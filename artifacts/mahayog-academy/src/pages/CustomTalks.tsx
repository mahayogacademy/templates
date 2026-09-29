import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { ArrowRight, Mic, Users, Building2, Leaf, Globe, Clock } from "lucide-react";

const b = import.meta.env.BASE_URL;

const FORMATS = [
  { icon: Mic, key: "keynote" },
  { icon: Users, key: "workshop" },
  { icon: Globe, key: "online" },
  { icon: Building2, key: "workplace" },
  { icon: Leaf, key: "retreat" },
  { icon: Clock, key: "series" },
];

const TOPICS = [
  { key: "meditation", tag: "signature" },
  { key: "self", tag: "" },
  { key: "stress", tag: "corporate" },
  { key: "kundalini", tag: "" },
  { key: "dharma", tag: "" },
  { key: "ayurveda", tag: "" },
  { key: "death", tag: "" },
  { key: "guru", tag: "" },
];

const WHO = ["yoga", "universities", "corporations", "spiritual", "retreats", "healthcare", "faith", "online"];

export default function CustomTalks() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#faf9f6] font-['Inter']">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/custom-talks-hero.png`}
            alt={t("supportUI.customTalks.images.hero")}
            className="w-full h-full object-cover object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0803]/90 via-[#2c1205]/65 to-[#faf9f6]" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#e8c56a]/60" />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
              <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.5" fill="none"/>
            </svg>
            <div className="h-px w-10 bg-[#e8c56a]/60" />
          </div>
          <p className="text-[#e8c56a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.customTalks.brand")}</p>
          <h1 className="font-['Cormorant_Garamond'] text-4xl md:text-6xl font-light text-white leading-tight">
            {t("supportUI.customTalks.hero.title")}<br /><span className="text-[#e8c56a]">{t("supportUI.customTalks.hero.emphasis")}</span>
          </h1>
          <p className="text-white text-sm tracking-widest uppercase font-light mt-4">
            {t("supportUI.customTalks.hero.subtitle")}
          </p>
          <div className="flex items-center justify-center gap-4 mt-8 flex-wrap">
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 bg-[#b8892a] hover:bg-[#9d7422] text-white text-sm px-7 py-3 rounded-full tracking-wider transition-colors duration-200 cursor-pointer">
                {t("supportUI.customTalks.enquire")} <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-20 px-6 bg-[#faf9f6]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.customTalks.about.kicker")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light leading-snug">
              {t("supportUI.customTalks.about.title")}
            </h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-5 text-[#4a3728] text-base leading-relaxed">
              <p>
                {t("supportUI.customTalks.about.paragraphOne")}
              </p>
              <p>
                {t("supportUI.customTalks.about.paragraphTwo")}
              </p>
              <p>
                {t("supportUI.customTalks.about.paragraphThree")}
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 border border-[#b8892a]/40 text-[#b8892a] hover:bg-[#b8892a]/8 text-sm font-medium px-6 py-3 rounded-full transition-colors cursor-pointer mt-2">
                  {t("supportUI.customTalks.about.button")} <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </span>
              </Link>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-md border border-[#e8dece]">
              <img
                src={`${b}images/custom-talks-workshop.png`}
                alt={t("supportUI.customTalks.images.workshop")}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── TOPICS ── */}
      <section className="py-20 px-6 bg-[#f4ede0]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.customTalks.topics.kicker")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("supportUI.customTalks.topics.title")}</h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
            <p className="text-[#6a5c48] text-base mt-4 max-w-xl mx-auto">
              {t("supportUI.customTalks.topics.intro")}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {TOPICS.map(({ key, tag }) => (
              <div key={key} className="flex items-center gap-3 bg-white rounded-2xl px-6 py-4 border border-[#e8dece] shadow-sm">
                <div className="w-2 h-2 rounded-full bg-[#b8892a] flex-shrink-0" />
                <p className="text-[#2c1a08] text-base font-medium flex-1">{t(`supportUI.customTalks.topics.items.${key}`)}</p>
                {tag && (
                  <span className="text-sm uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-[#b8892a]/10 text-[#b8892a] font-medium flex-shrink-0">
                    {t(`supportUI.customTalks.topics.tags.${tag}`)}
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-[#9a8070] text-base mt-8 italic">
            {t("supportUI.customTalks.topics.outro")}
          </p>
        </div>
      </section>

      {/* ── FORMATS ── */}
      <section className="py-20 px-6 bg-[#faf9f6]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.customTalks.formats.kicker")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("supportUI.customTalks.formats.title")}</h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FORMATS.map(({ icon: Icon, key }) => (
              <div key={key} className="bg-white rounded-2xl p-6 border border-[#e8dece] shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-full bg-[#b8892a]/10 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-[#b8892a]" />
                </div>
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-medium mb-1">{t(`supportUI.customTalks.formats.items.${key}.duration`)}</p>
                <h3 className="font-['Cormorant_Garamond'] text-xl text-[#2c1a08] font-medium mb-3">{t(`supportUI.customTalks.formats.items.${key}.title`)}</h3>
                <p className="text-[#6a5c48] text-base leading-relaxed">{t(`supportUI.customTalks.formats.items.${key}.description`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE BANNER ── */}
      <section className="relative py-16 px-6 overflow-hidden">
        <img
          src={`${b}images/quote-banner-bg.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#1a0c03]/70" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mx-auto mb-6">
            <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.2" fill="none"/>
          </svg>
          <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl text-white font-light italic leading-snug mb-4">
            {t("supportUI.customTalks.quote")}
          </p>
          <p className="text-[#e8c56a] text-xs tracking-widest uppercase">{t("supportUI.customTalks.quoteAttribution")}</p>
        </div>
      </section>

      {/* ── WHO IS THIS FOR ── */}
      <section className="py-20 px-6 bg-[#f4ede0]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden shadow-md border border-[#e8dece]">
              <img
                src={`${b}images/custom-talks-community.jpg`}
                alt={t("supportUI.customTalks.images.community")}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.customTalks.audience.kicker")}</p>
              <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light mb-6 leading-snug">
                {t("supportUI.customTalks.audience.title")}
              </h2>
              <div className="space-y-3">
                {WHO.map((item) => (
                  <div key={item} className="flex items-center gap-3 bg-white rounded-xl px-5 py-3 border border-[#e8dece]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#b8892a] flex-shrink-0" />
                    <p className="text-[#4a3728] text-base">{t(`supportUI.customTalks.audience.items.${item}`)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ENQUIRE CTA ── */}
      <section className="py-20 px-6 bg-[#1e1208]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#e8c56a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.customTalks.cta.kicker")}</p>
          <h2 className="font-['Cormorant_Garamond'] text-4xl text-white font-light mb-5">
            {t("supportUI.customTalks.cta.title")}
          </h2>
          <p className="text-[#c4b49a] text-base leading-relaxed max-w-xl mx-auto mb-10">
            {t("supportUI.customTalks.cta.description")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 bg-[#b8892a] hover:bg-[#9d7422] text-white text-sm px-8 py-3.5 rounded-full tracking-wider transition-colors duration-200 cursor-pointer shadow-md">
                {t("supportUI.customTalks.cta.send")} <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </span>
            </Link>
            <Link href="/founder-guru">
              <span className="inline-flex items-center gap-2 border border-[#b8892a]/40 text-[#e8c56a] hover:bg-[#b8892a]/10 text-sm px-8 py-3.5 rounded-full tracking-wider transition-colors duration-200 cursor-pointer">
                {t("supportUI.customTalks.cta.teacher")}
              </span>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
