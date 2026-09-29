import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { Monitor, CalendarDays, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const b = import.meta.env.BASE_URL;

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#e0d5c4] last:border-0">
      <button
        className="w-full text-left py-5 flex items-start justify-between gap-4 group"
        onClick={() => setOpen(!open)}
      >
        <span className="font-['Cormorant_Garamond'] text-xl font-semibold text-[#3d3830] group-hover:text-[#9d7422] transition-colors duration-200 leading-snug">
          {q}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#b8892a] shrink-0 mt-0.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          strokeWidth={1.5}
        />
      </button>
      {open && (
        <div className="pb-5 pr-8">
          <p className="text-base text-[#5a5248] leading-relaxed whitespace-pre-line">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function GuruDarshan() {
  const { t } = useTranslation();
  const ways = t("contactUI.guru.ways", { returnObjects: true }) as { title: string; sub: string; desc: string; detail: string; cta: string }[];
  const etiquette = t("contactUI.guru.etiquette", { returnObjects: true }) as { title: string; desc: string }[];
  const faqs = t("contactUI.guru.faqs", { returnObjects: true }) as { q: string; a: string }[];
  return (
    <div className="bg-[#faf9f6] text-[#3d3830]">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[65vh] min-h-[460px] flex items-center justify-center overflow-hidden">
        <img
          src={`${b}images/gurudev-darshan-hero.jpg`}
          alt={t("contactUI.guru.imageAlt.hero")}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0500]/75 via-[#1a0c03]/50 to-[#faf9f6]" />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-[#e8c56a]" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.2" fill="none"/>
            </svg>
            <div className="h-px w-12 bg-[#e8c56a]" />
          </div>
          <h1 className="font-['Cormorant_Garamond'] text-6xl md:text-7xl font-light text-white leading-none mb-4">
            {t("contactUI.guru.hero.title")}
          </h1>
          <p className="text-base text-[#f0e4c8] tracking-widest uppercase font-light mb-8">
            {t("contactUI.guru.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#b8892a] font-medium mb-4">{t("contactUI.guru.intro.eyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[#3d3830] leading-tight mb-6">
              {t("contactUI.guru.intro.title")}
            </h2>
            <p className="text-[#5a5248] leading-relaxed mb-5">
              {t("contactUI.guru.intro.paragraph1")}
            </p>
            <p className="text-[#5a5248] leading-relaxed mb-5">
              {t("contactUI.guru.intro.paragraph2")}
            </p>
            <p className="text-[#5a5248] leading-relaxed">
              {t("contactUI.guru.intro.paragraph3")}
            </p>
          </div>

          {/* quote block */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl shadow-[#b8892a]/10">
              <img
                src={`${b}images/gurudev-darshan-smile.jpg`}
                alt={t("contactUI.guru.imageAlt.portrait")}
                className="w-full h-72 object-cover object-center"
              />
            </div>
            <div className="mt-8 pl-6 border-l-2 border-[#b8892a]/40">
              <p className="font-['Cormorant_Garamond'] text-xl italic font-light text-[#4a4038] leading-relaxed mb-3">
                {t("contactUI.guru.quote.guru")}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-[#b8892a] font-medium">
               {t("contactUI.guru.quote.attribution")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TWO WAYS ── */}
      <section className="py-20 px-6" style={{ background: "linear-gradient(180deg, #f5ede0 0%, #ede3cf 100%)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.25em] text-[#b8892a] font-medium mb-3">{t("contactUI.guru.waysEyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[#3d3830]">
              {t("contactUI.guru.waysTitle")}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {ways.map((w, index) => {
              const Icon = index === 0 ? Monitor : CalendarDays;
              const href = index === 0 ? "/register" : "/contact";
              const style = index === 0
                ? { bg: "bg-[#faf9f6]", border: "border-[#e8dece]" }
                : { bg: "bg-[#fdf8f0]", border: "border-[#e8dece]" };
              return (
                <div key={w.title} className={`rounded-2xl border ${style.border} ${style.bg} p-7 flex flex-col`}>
                  <div className="w-10 h-10 rounded-full bg-[#b8892a]/10 flex items-center justify-center mb-5 shrink-0">
                    <Icon className="w-5 h-5 text-[#b8892a]" strokeWidth={1.5} />
                  </div>
                  <p className="font-['Cormorant_Garamond'] text-xl font-light text-[#3d3830] mb-1">{w.title}</p>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#b8892a] font-medium mb-4">{w.sub}</p>
                  <p className="text-sm text-[#5a5248] leading-relaxed mb-4 flex-1">{w.desc}</p>
                  <p className="text-xs text-[#7a6e64] italic leading-relaxed mb-5">{w.detail}</p>
                  <Link href={href}>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#b8892a] hover:text-[#9d7422] font-medium transition-colors cursor-pointer">
                      {w.cta}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── IMAGE BREAK ── */}
      <section className="relative h-72 overflow-hidden">
        <img
          src={`${b}images/guru-blessing.jpg`}
          alt={t("contactUI.guru.imageAlt.blessing")}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0c03]/70 via-transparent to-[#1a0c03]/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-white text-center max-w-xl px-6"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}>
            {t("contactUI.guru.imageQuote")}
          </p>
        </div>
      </section>

      {/* ── DARSHAN BEYOND DISTANCE ── */}
      <section className="py-20 px-6 bg-[#f4ede0]">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-12 h-px bg-[#b8892a]/50 mx-auto mb-8" />
          <p className="text-xs uppercase tracking-[0.25em] text-[#b8892a] font-medium mb-4">{t("contactUI.guru.near.eyebrow")}</p>
          <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[#3d3830] mb-6">
            {t("contactUI.guru.near.title")}
          </h2>
          <p className="text-[#5a5248] leading-relaxed text-lg">
            {t("contactUI.guru.near.description")}
          </p>
        </div>
      </section>

      {/* ── ETIQUETTE ── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#b8892a] font-medium mb-4">{t("contactUI.guru.preparing.eyebrow")}</p>
              <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[#3d3830] leading-tight mb-4">
                {t("contactUI.guru.preparing.title")}
              </h2>
              <p className="text-[#5a5248] leading-relaxed mb-10">
                {t("contactUI.guru.preparing.description")}
              </p>

              <div className="space-y-7">
                {etiquette.map((e, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-7 h-7 rounded-full bg-[#b8892a]/12 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="font-['Cormorant_Garamond'] text-sm text-[#b8892a] font-semibold">{i + 1}</span>
                    </div>
                    <div>
                      <p className="text-base font-medium text-[#3d3830] mb-1">{e.title}</p>
                      <p className="text-base text-[#6a6258] leading-relaxed">{e.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-lg shadow-[#b8892a]/8">
                <img
                  src={`${b}images/gurudev-darshan-congregation.jpg`}
                  alt={t("contactUI.guru.imageAlt.congregation")}
                  className="w-full h-64 object-cover object-center"
                />
              </div>
              <div className="rounded-xl bg-[#fdf6ec] border border-[#e8dece] p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-[#b8892a] font-medium mb-3">{t("contactUI.guru.grace.eyebrow")}</p>
                <p className="text-base text-[#5a5248] leading-relaxed">
                  {t("contactUI.guru.grace.description")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-6" style={{ background: "linear-gradient(180deg, #ede3cf 0%, #e8dcc8 100%)" }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-[#b8892a] font-medium mb-3">{t("contactUI.guru.faqEyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl font-light text-[#3d3830]">
              {t("contactUI.guru.faqTitle")}
            </h2>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-[#e0d5c4] px-8 py-2">
            {faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative py-24 px-6 overflow-hidden"
        style={{
          backgroundImage: `url(${b}images/gurudev-seek-guidance.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center 60%",
        }}
      >
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(135deg, rgba(12,5,1,0.88) 0%, rgba(38,16,4,0.82) 50%, rgba(15,7,1,0.90) 100%)" }}
        />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(184,137,42,0.18) 0%, transparent 65%)" }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#b8892a]/50 to-transparent" />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-14 bg-[#e8c56a]/30" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.2" fill="none"/>
            </svg>
            <div className="h-px w-14 bg-[#e8c56a]/30" />
          </div>
          <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-light text-white leading-tight mb-4"
            style={{ textShadow: "0 0 40px rgba(212,160,48,0.3), 0 2px 20px rgba(0,0,0,0.6)" }}
          >
            {t("contactUI.guru.cta.title")}
          </h2>
          <p className="text-[#c8b08a] text-base leading-relaxed mb-10 max-w-md mx-auto">
            {t("contactUI.guru.cta.description")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 bg-[#b8892a] hover:bg-[#d4a030] text-white text-sm px-9 py-4 rounded-full tracking-widest transition-all duration-300 cursor-pointer"
                style={{ boxShadow: "0 0 30px rgba(184,137,42,0.3), 0 4px 20px rgba(0,0,0,0.4)" }}
              >
                {t("contactUI.guru.cta.request")}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
            <Link href="/register">
              <span className="inline-flex items-center gap-2 border border-[#e8c56a]/50 text-[#e8c56a] hover:bg-[#e8c56a]/10 text-sm px-9 py-4 rounded-full tracking-widest transition-all duration-300 cursor-pointer">
                {t("contactUI.guru.cta.join")}
              </span>
            </Link>
          </div>
          <p className="text-[#7a6248] text-xs mt-6 tracking-wide">{t("contactUI.guru.cta.note")}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
