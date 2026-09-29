import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const readJson = (relative) => JSON.parse(readFileSync(path.join(root, relative), "utf8"));
const languages = ["en", "hi", "ne"];
const problems = [];

function leafTypes(value, prefix = "") {
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).flatMap(([key, child]) =>
        Object.entries(leafTypes(child, prefix ? `${prefix}.${key}` : key)),
      ),
    );
  }
  return { [prefix]: typeof value };
}

function checkShape(label, english, translated, language) {
  const source = leafTypes(english);
  const target = leafTypes(translated);
  for (const [key, type] of Object.entries(source)) {
    if (target[key] !== type) problems.push(`${language} ${label}.${key}: expected ${type}, got ${target[key] ?? "missing"}`);
  }
  for (const key of Object.keys(target)) {
    if (!(key in source)) problems.push(`${language} ${label}.${key}: key absent from English`);
  }
}

const locale = Object.fromEntries(languages.map(lang => [lang, readJson(`src/i18n/locales/${lang}.json`)]));
const englishResources = { ...locale.en };
for (const lang of ["hi", "ne"]) checkShape("base", locale.en, locale[lang], lang);

const sectionDir = "src/i18n/sections";
const sectionNames = new Set(readdirSync(path.join(root, sectionDir)).filter(name => name.endsWith(".json")).map(name => name.replace(/\.(en|hi|ne)\.json$/, "")));
for (const section of sectionNames) {
  const files = Object.fromEntries(languages.map(lang => [lang, `${sectionDir}/${section}.${lang}.json`]));
  for (const lang of languages) {
    if (!readdirSync(path.join(root, sectionDir)).includes(`${section}.${lang}.json`)) {
      problems.push(`Missing ${lang} dictionary for ${section}`);
    }
  }
  if (languages.some(lang => problems.includes(`Missing ${lang} dictionary for ${section}`))) continue;
  const values = Object.fromEntries(languages.map(lang => [lang, readJson(files[lang])]));
  for (const key of Object.keys(values.en)) {
    if (key in englishResources) problems.push(`Duplicate English translation key: ${key}`);
  }
  Object.assign(englishResources, values.en);
  for (const lang of ["hi", "ne"]) checkShape(section, values.en, values[lang], lang);
}

function checkTranslationReferences(dir) {
  for (const name of readdirSync(dir)) {
    const file = path.join(dir, name);
    if (statSync(file).isDirectory()) {
      checkTranslationReferences(file);
    } else if (file.endsWith(".tsx")) {
      const source = readFileSync(file, "utf8");
      for (const match of source.matchAll(/\bt\(\s*["']([A-Za-z0-9_.-]+)["']/g)) {
        const value = match[1].split(".").reduce((current, key) => current?.[key], englishResources);
        if (value === undefined) problems.push(`Missing English key ${match[1]} in ${path.relative(root, file)}`);
      }
    }
  }
}
checkTranslationReferences(path.join(root, "src"));

const enrolmentSource = readFileSync(path.join(root, "src/components/EnrolmentForm.tsx"), "utf8");
const countryList = enrolmentSource.match(/const COUNTRIES = \[([\s\S]*?)\];/)?.[1];
if (!countryList) {
  problems.push("Could not find the enrolment country list");
} else {
  const canonicalCountries = [...countryList.matchAll(/"([^"]+)"/g)].map(match => match[1]);
  for (const lang of ["hi", "ne"]) {
    const labels = readJson(`src/data/countryNames.${lang}.json`);
    for (const country of canonicalCountries) {
      if (!labels[country]?.trim()) problems.push(`${lang}: missing country name for ${country}`);
    }
    for (const country of Object.keys(labels)) {
      if (!canonicalCountries.includes(country)) problems.push(`${lang}: unknown country ${country}`);
    }
  }
}

const articles = Object.fromEntries(["hi", "ne"].map(lang => [lang, readJson(`src/data/articleTranslations.${lang}.json`)]));
const ids = [...readFileSync(path.join(root, "src/data/articles.ts"), "utf8").matchAll(/^\s{4}id: "([^"]+)",/gm)].map(match => match[1]);
for (const lang of ["hi", "ne"]) {
  if (Object.keys(articles[lang]).sort().join() !== ids.sort().join()) {
    problems.push(`${lang} teaching article IDs do not match English`);
  }
  for (const id of ids) {
    const article = articles[lang][id];
    if (!article) continue;
    for (const key of ["title", "tag", "date", "excerpt"]) {
      if (!article[key]?.trim()) problems.push(`${lang} ${id}: missing ${key}`);
    }
    if (!Array.isArray(article.content)) problems.push(`${lang} ${id}: missing content`);
  }
}
for (const id of ids) {
  const hindi = articles.hi[id]?.content;
  const nepali = articles.ne[id]?.content;
  if (!hindi || !nepali || hindi.length !== nepali.length) {
    problems.push(`${id}: article body block counts differ`);
    continue;
  }
  hindi.forEach((block, index) => {
    if (block.type !== nepali[index].type) problems.push(`${id}: block ${index} type differs`);
    for (const [lang, copy] of [["hi", block], ["ne", nepali[index]]]) {
      if (copy.type === "list") {
        if (!Array.isArray(copy.items) || !copy.items.length || copy.items.some(item => !item.trim())) {
          problems.push(`${lang} ${id}: empty list in block ${index}`);
        }
      } else if (copy.type === "image") {
        if (!copy.alt?.trim()) problems.push(`${lang} ${id}: empty image description in block ${index}`);
      } else if (!copy.text?.trim()) {
        problems.push(`${lang} ${id}: empty text in block ${index}`);
      }
    }
  });
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Translation structure is complete across ${sectionNames.size} sections and ${ids.length} teaching articles.`);
}