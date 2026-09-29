import Nav from "@/components/Nav";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

const b = import.meta.env.BASE_URL;


const CEREMONY_GALLERY = [
  { src: "hanumad-siddhababa-throne.jpg", key: "gallery.ceremony0" },
  { src: "hanumad-crowd-satsang.jpg", key: "gallery.ceremony1" },
  { src: "hanumad-puja-outdoor.jpg", key: "gallery.ceremony2" },
  { src: "hanumad-crowd-hanuman.jpg", key: "gallery.ceremony3" },
  { src: "hanumad-venue-aerial.jpg", key: "gallery.ceremony4" },
  { src: "hanumad-mandap-night.jpg", key: "gallery.ceremony5" },
  { src: "hanumad-devotees-yellow.jpg", key: "gallery.ceremony6" },
  { src: "hanumad-aarati-night.jpg", key: "gallery.ceremony7" },
  { src: "hanumad-satsang-stage.jpg", key: "gallery.ceremony8" },
  { src: "hanumad-satsang-women.jpg", key: "gallery.ceremony9" },
  { src: "hanumad-girls-dance.jpg", key: "gallery.ceremony10" },
  { src: "hanumad-cultural-performers.jpg", key: "gallery.ceremony11" },
  { src: "hanumad-siddhababa-havan.jpg", key: "gallery.ceremony12" },
  { src: "hanumad-havan-night.jpg", key: "gallery.ceremony13" },
];

const SAINTS_GALLERY = [
  { src: "hanumad-two-saints.jpg", key: "gallery.saints0" },
  { src: "hanumad-bageshwar-arrival.jpg", key: "gallery.saints1" },
  { src: "hanumad-blessing.jpg", key: "gallery.saints2" },
  { src: "hanumad-puja-lingam.jpg", key: "gallery.saints3" },
  { src: "hanumad-saints-river.jpg", key: "gallery.saints4" },
  { src: "hanumad-world-record.jpg", key: "gallery.saints5" },
];

export default function HanumadDetail() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#faf9f6] font-['Inter']">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/hanumad-satsang-tent.jpg`}
            alt={t("eventBUI.hanumad.heroAlt")}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0803]/80 via-[#2c1205]/50 to-[#faf9f6]" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#e8c56a]/60" />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
              <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.5" fill="none"/>
            </svg>
            <div className="h-px w-10 bg-[#e8c56a]/60" />
          </div>
          <p className="text-[#e8c56a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.hanumad.heroDate")}</p>
          <h1 className="font-['Cormorant_Garamond'] text-4xl md:text-6xl font-light text-white leading-tight">
            {t("eventBUI.hanumad.title")}
          </h1>
          <p className="text-[#f0e4c8] text-base tracking-widest uppercase font-light mt-4">
            {t("eventBUI.hanumad.subtitle")}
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
            { value: "31", label: t("eventBUI.hanumad.stat0") },
            { value: "Kotihom", label: t("eventBUI.hanumad.stat1") },
            { value: t("eventBUI.hanumad.statDate"), label: t("eventBUI.hanumad.stat2") },
            { value: "Barahakshetra", label: t("eventBUI.hanumad.stat3") },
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
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.hanumad.occasion")}</p>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-5 text-[#4a3f35] text-base leading-relaxed">
              <p>
                {t("eventBUI.hanumad.context0")}
              </p>
              <p>
                {t("eventBUI.hanumad.context1")}
              </p>
              <p>
                {t("eventBUI.hanumad.context2")}
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={`${b}images/hanumad-venue-aerial.jpg`}
                alt={t("eventBUI.hanumad.venueAlt")}
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT IS KOTIHOM ── */}
      <section className="py-20 px-6 bg-[#f4ede0]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.hanumad.ceremony")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("eventBUI.hanumad.whatKotihom")}</h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-5 text-[#4a3f35] text-base leading-relaxed">
              <p>
                {t("eventBUI.hanumad.kotihom0")}
              </p>
              <p>
                {t("eventBUI.hanumad.kotihom1")}
              </p>
              <p>
                {t("eventBUI.hanumad.kotihom2")}
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-[#faf9f6] rounded-xl border border-[#e8dece] p-5">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold mb-1">{t("eventBUI.hanumad.fact0Title")}</p>
                <p className="text-[#3a2f28] text-sm leading-relaxed">{t("eventBUI.hanumad.fact0")}</p>
              </div>
              <div className="bg-[#faf9f6] rounded-xl border border-[#e8dece] p-5">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold mb-1">{t("eventBUI.hanumad.fact1Title")}</p>
                <p className="text-[#3a2f28] text-sm leading-relaxed">{t("eventBUI.hanumad.fact1")}</p>
              </div>
              <div className="bg-[#faf9f6] rounded-xl border border-[#e8dece] p-5">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold mb-1">{t("eventBUI.hanumad.fact2Title")}</p>
                <p className="text-[#3a2f28] text-sm leading-relaxed">{t("eventBUI.hanumad.fact2")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAM SCHEDULE ── */}
      <section className="py-20 px-6 bg-[#faf9f6]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.hanumad.programme")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("eventBUI.hanumad.programmeDate")}</h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Phase 1 */}
            <div className="bg-[#f4ede0] rounded-2xl border border-[#e8dece] overflow-hidden">
              <div className="bg-[#2c1a08] px-5 py-4">
                <p className="text-[#e8c56a] text-sm uppercase tracking-[0.25em] font-medium">{t("eventBUI.hanumad.phase0Date")}</p>
                <p className="font-['Cormorant_Garamond'] text-xl text-white font-light mt-0.5">{t("eventBUI.hanumad.phase0Title")}</p>
              </div>
              <div className="px-5 py-5 space-y-4">
                <div>
                  <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold">{t("eventBUI.hanumad.date0")}</p>
                  <p className="text-[#2c1a08] text-sm font-medium mt-0.5">{t("eventBUI.hanumad.item0Title")}</p>
                  <p className="text-[#6a5c48] text-xs mt-0.5 leading-relaxed">{t("eventBUI.hanumad.item0Desc")}</p>
                </div>
                <div className="w-full h-px bg-[#e8dece]" />
                <div>
                  <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold">{t("eventBUI.hanumad.date1")}</p>
                  <p className="text-[#2c1a08] text-sm font-medium mt-0.5">{t("eventBUI.hanumad.item1Title")}</p>
                  <p className="text-[#6a5c48] text-xs mt-0.5 leading-relaxed">{t("eventBUI.hanumad.item1Desc")}</p>
                </div>
              </div>
            </div>

            {/* Phase 2: highlight */}
            <div className="bg-[#f4ede0] rounded-2xl border-2 border-[#b8892a] overflow-hidden">
              <div className="bg-[#2c1a08] px-5 py-4">
                <p className="text-[#e8c56a] text-sm uppercase tracking-[0.25em] font-medium">{t("eventBUI.hanumad.phase1Date")}</p>
                <p className="font-['Cormorant_Garamond'] text-xl text-white font-semibold mt-0.5">{t("eventBUI.hanumad.phase1Title")}</p>
              </div>
              <div className="px-5 py-5 space-y-4">
                <div>
                  <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold">{t("eventBUI.hanumad.date2")}</p>
                  <p className="text-[#2c1a08] text-sm font-medium mt-0.5">{t("eventBUI.hanumad.item2Title")}</p>
                  <p className="text-[#6a5c48] text-xs mt-0.5">{t("eventBUI.hanumad.item2Desc")}</p>
                </div>
                <div className="w-full h-px bg-[#e8dece]" />
                <div>
                  <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold">{t("eventBUI.hanumad.date3")}</p>
                  <p className="text-[#2c1a08] text-sm font-medium mt-0.5">{t("eventBUI.hanumad.item3Title")}</p>
                </div>
                <div className="w-full h-px bg-[#e8dece]" />
                <div>
                  <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold">{t("eventBUI.hanumad.date4")}</p>
                  <p className="text-[#2c1a08] text-sm font-medium mt-0.5">{t("eventBUI.hanumad.item4Title")}</p>
                </div>
                <div className="w-full h-px bg-[#e8dece]" />
                <div>
                  <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold">{t("eventBUI.hanumad.date5")}</p>
                  <p className="text-[#2c1a08] text-sm font-medium mt-0.5">{t("eventBUI.hanumad.item5Title")}</p>
                </div>
                <div className="w-full h-px bg-[#e8dece]" />
                <div>
                  <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold">{t("eventBUI.hanumad.date6")}</p>
                  <p className="text-[#2c1a08] text-sm font-medium mt-0.5">{t("eventBUI.hanumad.item6Title")}</p>
                </div>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="bg-[#f4ede0] rounded-2xl border border-[#e8dece] overflow-hidden">
              <div className="bg-[#2c1a08] px-5 py-4">
                <p className="text-[#e8c56a] text-sm uppercase tracking-[0.25em] font-medium">{t("eventBUI.hanumad.phase2Date")}</p>
                <p className="font-['Cormorant_Garamond'] text-xl text-white font-light mt-0.5">{t("eventBUI.hanumad.phase2Title")}</p>
              </div>
              <div className="px-5 py-5 space-y-4">
                <div>
                  <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold">{t("eventBUI.hanumad.date7")}</p>
                  <p className="text-[#2c1a08] text-sm font-medium mt-0.5">{t("eventBUI.hanumad.item7Title")}</p>
                  <p className="text-[#6a5c48] text-xs mt-0.5 leading-relaxed">{t("eventBUI.hanumad.item7Desc")}</p>
                </div>
                <div className="w-full h-px bg-[#e8dece]" />
                <div>
                  <p className="text-[#b8892a] text-sm uppercase tracking-[0.2em] font-semibold">{t("eventBUI.hanumad.date8")}</p>
                  <p className="text-[#2c1a08] text-sm font-medium mt-0.5">{t("eventBUI.hanumad.item8Title")}</p>
                  <p className="text-[#6a5c48] text-xs mt-0.5 leading-relaxed">{t("eventBUI.hanumad.item8Desc")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TWO SAINTS ── */}
      <section className="py-20 px-6 bg-[#f4ede0]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.hanumad.meetingEyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("eventBUI.hanumad.meetingTitle")}</h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-2xl mx-auto leading-relaxed">
              {t("eventBUI.hanumad.meetingDescription", {
                name: t("eventBUI.common.bageshwarName"),
                guru: t("eventBUI.common.guruName"),
              })}
            </p>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SAINTS_GALLERY.map(({ src, key }) => (
              <div key={src} className="rounded-2xl overflow-hidden shadow-lg group aspect-[4/3]">
                <img
                  src={`${b}images/${src}`}
                  alt={t(`eventBUI.hanumad.gallery.${key}`)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
          {/* World Book of Records callout */}
          <div className="mt-10 bg-[#6b3a00] rounded-2xl p-8 text-center border-2 border-[#b8892a]/50">
            <p className="text-[#e8c56a] text-sm uppercase tracking-[0.3em] font-medium mb-2">{t("eventBUI.hanumad.recordsTitle")}</p>
            <p className="font-['Cormorant_Garamond'] text-2xl text-white font-light leading-snug">
              {t("eventBUI.hanumad.recordsDescription")}
            </p>
          </div>
        </div>
      </section>

      {/* ── CEREMONY GALLERY ── */}
      <section className="py-20 px-6 bg-[#faf9f6]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.hanumad.galleryEyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("eventBUI.hanumad.galleryTitle")}</h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-xl mx-auto leading-relaxed">
              {t("eventBUI.hanumad.galleryDescription")}
            </p>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          {/* Featured row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {CEREMONY_GALLERY.slice(0, 2).map(({ src, key }) => (
              <div key={src} className="rounded-2xl overflow-hidden shadow-lg group aspect-[4/3]">
                <img
                  src={`${b}images/${src}`}
                  alt={t(`eventBUI.hanumad.gallery.${key}`)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CEREMONY_GALLERY.slice(2).map(({ src, key }) => (
              <div key={src} className="rounded-2xl overflow-hidden shadow-lg group aspect-[4/3]">
                <img
                  src={`${b}images/${src}`}
                  alt={t(`eventBUI.hanumad.gallery.${key}`)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS CALLOUT ── */}
      <section className="py-20 px-6 bg-[#f4ede0]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-6">{t("eventBUI.hanumad.blessingsEyebrow")}</p>
          <h2 className="font-['Cormorant_Garamond'] text-3xl text-[#2c1a08] font-light mb-10">{t("eventBUI.hanumad.blessingsTitle")}</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-left">
            {[
              t("eventBUI.hanumad.benefit0"),
              t("eventBUI.hanumad.benefit1"),
              t("eventBUI.hanumad.benefit2"),
              t("eventBUI.hanumad.benefit3"),
              t("eventBUI.hanumad.benefit4"),
              t("eventBUI.hanumad.benefit5"),
            ].map((benefit) => (
              <div key={benefit} className="flex gap-3 items-start bg-[#faf9f6] rounded-xl p-4 border border-[#e8dece]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#b8892a] mt-2 flex-shrink-0" />
                <p className="text-[#4a3f35] text-sm leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING QUOTE ── */}
      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/hanumad-mandap-night.jpg`}
            alt=""
            aria-hidden
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/75" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="mx-auto mb-6 opacity-60">
            <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.2" fill="none"/>
          </svg>
          <blockquote className="font-['Cormorant_Garamond'] text-3xl md:text-4xl text-white font-light italic leading-snug mb-6">
            <span className="whitespace-pre-line">{t("eventBUI.hanumad.quote")}</span>
          </blockquote>
          <p className="text-[#e8c56a] text-sm tracking-widest uppercase">{t("eventBUI.hanumad.quoteSource")}</p>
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
          <Link href="/contact"
            className="sm:ml-auto text-sm bg-[#b8892a] hover:bg-[#9a6e1a] text-white px-5 py-2.5 rounded-full transition-colors">
            {t("eventBUI.common.contactAcademy")}
          </Link>
        </div>
      </section>
    </div>
  );
}
