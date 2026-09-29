import Nav from "@/components/Nav";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const b = import.meta.env.BASE_URL;

const PLAYLISTS = [
  {
    id: "PLVoaXKRxO25o_ttbnjnFnxUmuXJ6QB350",
    titleKey: "playlist0Title",
    descKey: "playlist0Desc",
  },
  {
    id: "PLVoaXKRxO25p2flnb8Hql_iGwfEv7eFBk",
    titleKey: "playlist1Title",
    descKey: "playlist1Desc",
  },
];

export default function RamarchanDetail() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#faf9f6] font-['Inter']">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/ramarchan-mahayagya.jpg`}
            alt={t("eventBUI.ramarchan.heroAlt")}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0803]/75 via-[#2c1205]/45 to-[#faf9f6]" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#e8c56a]/60" />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
              <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.5" fill="none"/>
            </svg>
            <div className="h-px w-10 bg-[#e8c56a]/60" />
          </div>
          <p className="text-[#e8c56a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.ramarchan.heroDate")}</p>
          <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-light text-white leading-tight">
            {t("eventBUI.ramarchan.title")}
          </h1>
          <p className="text-[#f0e4c8] text-base tracking-widest uppercase font-light mt-4">
            {t("eventBUI.ramarchan.subtitle")}
          </p>
        </div>
      </section>

      {/* ── BREADCRUMB ── */}
      <div className="bg-[#faf9f6] border-b border-[#e8dece]">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <Link href="/events" className="inline-flex items-center gap-2 text-sm text-[#b8892a] hover:text-[#9a6f1e] transition-colors font-medium">
            <ArrowLeft size={15} />
            {t("eventBUI.common.backEvents")}
          </Link>
        </div>
      </div>

      {/* ── STATS BANNER ── */}
      <section className="bg-[#1a0c03] py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "108", label: t("eventBUI.ramarchan.stat0") },
            { value: t("eventBUI.ramarchan.fullDay"), label: t("eventBUI.ramarchan.stat1") },
            { value: "2023", label: t("eventBUI.ramarchan.stat2") },
            { value: "Chaturmas", label: t("eventBUI.ramarchan.stat3") },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="font-['Cormorant_Garamond'] text-3xl md:text-4xl text-[#e8c56a] font-light">{value}</p>
              <p className="text-[#c8a96a]/70 text-sm uppercase tracking-[0.2em] mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTEXT ── */}
      <section className="py-20 px-6 bg-[#faf9f6]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.ramarchan.contextEyebrow")}</p>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-5 text-[#4a3f35] text-base leading-relaxed">
              <p>
                {t("eventBUI.ramarchan.context0")}
              </p>
              <p>
                {t("eventBUI.ramarchan.context1")}
              </p>
              <p>
                {t("eventBUI.ramarchan.context2")}
              </p>
            </div>
            <div className="bg-[#f4ede0] rounded-2xl p-8 border border-[#e8dece]">
              <p className="font-['Cormorant_Garamond'] text-2xl text-[#5c3d1e] italic leading-snug mb-4">
                {t("eventBUI.ramarchan.contextQuote")}
              </p>
              <p className="text-[#9a8f84] text-sm">{t("eventBUI.common.guruName")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT IS RAMARCHAN ── */}
      <section className="py-20 px-6 bg-[#f4ede0]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.ramarchan.practiceEyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("eventBUI.ramarchan.whatRamarchan")}</h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-5 text-[#4a3f35] text-base leading-relaxed">
              <p>
                {t("eventBUI.ramarchan.practice0")}
              </p>
              <p>
                {t("eventBUI.ramarchan.practice1")}
              </p>
              <p>
                {t("eventBUI.ramarchan.practice2")}
              </p>
              <p>
                {t("eventBUI.ramarchan.practice3")}
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-[#faf9f6] rounded-xl border border-[#e8dece] p-5">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold mb-1">{t("eventBUI.ramarchan.fact0Title")}</p>
                <p className="text-[#3a2f28] text-sm leading-relaxed">{t("eventBUI.ramarchan.fact0")}</p>
              </div>
              <div className="bg-[#faf9f6] rounded-xl border border-[#e8dece] p-5">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold mb-1">{t("eventBUI.ramarchan.fact1Title")}</p>
                <p className="text-[#3a2f28] text-sm leading-relaxed">{t("eventBUI.ramarchan.fact1")}</p>
              </div>
              <div className="bg-[#faf9f6] rounded-xl border border-[#e8dece] p-5">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold mb-1">{t("eventBUI.ramarchan.fact2Title")}</p>
                <p className="text-[#3a2f28] text-sm leading-relaxed">{t("eventBUI.ramarchan.fact2")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VIDEO PLAYLISTS ── */}
      <section className="py-20 px-6 bg-[#faf9f6] border-t-4 border-[#d6b77a]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.ramarchan.watch")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("eventBUI.ramarchan.recordingsTitle")}</h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-xl mx-auto leading-relaxed">
              {t("eventBUI.ramarchan.recordingsDescription")}
            </p>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="space-y-12">
            {PLAYLISTS.map(({ id, titleKey, descKey }) => (
              <div key={id}>
                <div className="mb-4">
                  <h3 className="font-['Cormorant_Garamond'] text-2xl text-[#2c1a08] font-light">{t(`eventBUI.ramarchan.${titleKey}`)}</h3>
                  <p className="text-[#6a5c48] text-sm mt-1 leading-relaxed">{t(`eventBUI.ramarchan.${descKey}`)}</p>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl border border-[#e8dece] aspect-video w-full">
                  <iframe
                    src={`https://www.youtube.com/embed/videoseries?list=${id}`}
                    title={t(`eventBUI.ramarchan.${titleKey}`)}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <p className="text-[#9a8f84] text-xs mt-2 text-right uppercase tracking-[0.15em]">
                  {t("eventBUI.ramarchan.youtubeChannel")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING QUOTE ── */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/ramarchan-mahayagya.jpg`}
            alt=""
            aria-hidden
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/72" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="mx-auto mb-6 opacity-60">
            <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.2" fill="none"/>
          </svg>
          <blockquote className="font-['Cormorant_Garamond'] text-3xl md:text-4xl text-white font-light italic leading-snug mb-6">
            {t("eventBUI.ramarchan.closingQuote")}
          </blockquote>
          <p className="text-[#e8c56a] text-sm tracking-widest uppercase">{t("eventBUI.ramarchan.quoteSource")}</p>
        </div>
      </section>

      {/* ── FOOTER NAV ── */}
      <section className="bg-[#faf9f6] py-12 px-6 border-t border-[#e8dece]">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link href="/events#historic"
            className="inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            <ArrowLeft size={14} />
            {t("eventBUI.common.historicEvents")}
          </Link>
          <Link href="/events/historic/hanumad-mahayagya"
            className="sm:ml-auto inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            {t("eventBUI.ramarchan.next")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
