import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import EnrolmentForm from "@/components/EnrolmentForm";
import { useSearch } from "wouter";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

const b = import.meta.env.BASE_URL;

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#e8dece] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-5 text-left gap-6 group"
      >
        <span className="font-['Cormorant_Garamond'] text-xl font-semibold text-[#3d3830] group-hover:text-[#9d7422] transition-colors duration-200 leading-snug">
          {q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#b8892a] shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          strokeWidth={1.5}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-400 ${open ? "max-h-[600px] pb-5" : "max-h-0"}`}>
        <p className="text-base text-[#6b6158] leading-relaxed whitespace-pre-line">{a}</p>
      </div>
    </div>
  );
}

type Program = "meditation" | "vedanta";

const PROGRAMMES = [
  {
    id: "meditation" as Program,
    labelKey: "meditationLabel",
    tagKey: "meditationTag",
    descKey: "meditationDesc",
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
        <path d="M12 3C12 3 15 8 15 12C15 16 12 21 12 21" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <path d="M12 3C12 3 9 8 9 12C9 16 12 21 12 21" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "vedanta" as Program,
    labelKey: "vedantaLabel",
    tagKey: "vedantaTag",
    descKey: "vedantaDesc",
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
        <path d="M4 19V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M4 19h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M8 7h8M8 10h8M8 13h5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function Register() {
  const { t } = useTranslation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initial: Program = params.get("for") === "vedanta" ? "vedanta" : "meditation";
  const [program, setProgram] = useState<Program>(initial);

  const active = PROGRAMMES.find(p => p.id === program)!;
  const faqs = t(`authUI.register.faq.${program}`, { returnObjects: true }) as [string, string][];

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[58vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <img
          src={`${b}images/register-hero.png`}
          alt={t("authUI.register.altHero")}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f05]/65 via-[#2c1a08]/50 via-70% to-[#faf9f6]" />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-[#e8c56a]" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.2" fill="none"/>
            </svg>
            <div className="h-px w-12 bg-[#e8c56a]" />
          </div>
          <span className="uppercase tracking-[0.25em] text-xs text-white font-medium [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]">{t("authUI.register.programmeRegistration")}</span>
          <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-7xl font-light text-white leading-none mt-2 mb-4 [text-shadow:0_2px_12px_rgba(0,0,0,0.35)]">
            {t("authUI.register.beginJourney")}
          </h1>
          <p className="text-base text-white/90 tracking-wide font-light [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]">
            {t("authUI.register.chooseProgramme")}
          </p>
        </div>
      </section>

      {/* ── PROGRAMME PICKER ── */}
      <section className="px-6 pt-16 pb-10 bg-[#faf9f6]">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-[#b8892a] mb-10 font-medium">
            {t("authUI.register.selectPath")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PROGRAMMES.map(p => {
              const selected = program === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProgram(p.id)}
                  aria-pressed={selected}
                  className={`group relative text-center flex flex-col items-center p-10 rounded-3xl transition-all duration-300 ${
                    selected
                      ? "bg-[#f0e8d5] shadow-lg shadow-[#b8892a]/12"
                      : "bg-white border border-[#e8dece] hover:border-[#b8892a]/40 hover:shadow-md hover:shadow-[#b8892a]/08"
                  }`}
                >
                  {/* top accent bar */}
                  <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-[3px] rounded-full transition-all duration-300 ${
                    selected ? "w-16 bg-[#b8892a]" : "w-0 bg-[#b8892a]"
                  }`} />

                  {/* icon */}
                  <div className={`mb-5 transition-colors duration-300 ${selected ? "text-[#b8892a]" : "text-[#c8a868]/60 group-hover:text-[#b8892a]/70"}`}>
                    <div className="w-14 h-14 flex items-center justify-center">
                      {p.icon}
                    </div>
                  </div>

                  {/* tag */}
                  <span className={`text-sm uppercase tracking-[0.22em] font-medium mb-2 transition-colors duration-300 ${selected ? "text-[#b8892a]" : "text-[#b8892a]/60"}`}>
                    {t(`authUI.register.${p.tagKey}`)}
                  </span>

                  {/* title */}
                  <p className={`font-['Cormorant_Garamond'] text-2xl font-semibold leading-snug mb-3 transition-colors duration-300 ${selected ? "text-[#2e1405]" : "text-[#5a3a18]"}`}>
                    {t(`authUI.register.${p.labelKey}`)}
                  </p>

                  {/* divider */}
                  <div className={`h-px w-10 mb-3 transition-colors duration-300 ${selected ? "bg-[#b8892a]/50" : "bg-[#e8dece]"}`} />

                  {/* description */}
                  <p className="text-sm text-[#7a5a30] leading-relaxed">{t(`authUI.register.${p.descKey}`)}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FORM ── */}
      <section className="relative py-14 px-6 overflow-hidden">
        <img
          src={`${b}images/register-form-mountains.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Subtle light overlay */}
        <div className="absolute inset-0 bg-[#faf9f6]/75" />
        {/* White fade from top */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#faf9f6] to-transparent" />
        <div className="relative z-10">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <span className="uppercase tracking-[0.25em] text-xs text-[#b8892a] font-medium">
              {t(program === "vedanta" ? "authUI.register.enrolmentForm" : "authUI.register.registrationForm")}
            </span>
            <h2 className="font-['Cormorant_Garamond'] text-3xl font-light text-[#2c1a08] mt-1">
              {t(`authUI.register.${active.labelKey}`)}
            </h2>
          </div>
          <EnrolmentForm program={program} key={program} />
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#e8dcc8] via-[#ede3cf] to-[#e2d4b8]">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#b8892a]/40" />
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#b8892a" strokeWidth="1.2" fill="none"/>
              </svg>
              <div className="h-px w-10 bg-[#b8892a]/40" />
            </div>
            <span className="uppercase tracking-[0.25em] text-xs text-[#b8892a] font-medium">{t("authUI.register.commonQuestions")}</span>
            <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[#2e1405] mt-2">
              {t(program === "vedanta" ? "authUI.register.aboutVedanta" : "authUI.register.aboutMeditation")}
            </h2>
          </div>
          <div>
            {faqs.map(([q, a]) => <FAQItem key={q} q={q} a={a} />)}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
