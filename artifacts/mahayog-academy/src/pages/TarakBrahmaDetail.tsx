import { Link } from "wouter";
import Nav from "@/components/Nav";
import { ArrowLeft, ArrowRight, Download, BookOpen } from "lucide-react";
import { useTranslation } from "react-i18next";

const b = import.meta.env.BASE_URL;

const GALLERY = [
  { src: "tbm-aerial-mandap-01.png", key: "gallery0" },
  { src: "tbm-aerial-mandap-02.png", key: "gallery1" },
  { src: "tbm-aerial-mandap-03.png", key: "gallery2" },
  { src: "tbm-havan-kund.png", key: "gallery3" },
  { src: "tbm-night-fire.jpg", key: "gallery4" },
  { src: "tbm-night-crowd.jpg", key: "gallery5" },
  { src: "tbm-saints-01.jpg", key: "gallery6" },
  { src: "tbm-ceremony-stage.jpg", key: "gallery7" },
  { src: "tbm-ceremony-stage-02.jpg", key: "gallery8" },
  { src: "tbm-crowd-01.jpg", key: "gallery9" },
  { src: "tbm-crowd-02.jpg", key: "gallery10" },
  { src: "tbm-bhumi-puja-01.jpg", key: "gallery11" },
  { src: "tbm-bhumi-puja-02.jpg", key: "gallery12" },
  { src: "tbm-bhumi-puja-03.jpg", key: "gallery13" },
  { src: "tbm-bhumi-puja-04.jpg", key: "gallery14" },
];

export default function TarakBrahmaDetail() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#faf9f6] font-['Inter']">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/tbm-aerial-mandap-01.png`}
            alt={t("eventBUI.tarak.heroAlt")}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f05]/70 via-[#2c1a08]/40 to-[#faf9f6]" />
        </div>
        <div className="relative z-10 text-center px-6">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#e8c56a]/60" />
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.5" fill="none"/>
            </svg>
            <div className="h-px w-10 bg-[#e8c56a]/60" />
          </div>
          <p className="text-[#e8c56a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventBUI.tarak.heroDate")}</p>
          <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-light text-white leading-tight">
            {t("eventBUI.tarak.title")}
          </h1>
          <p className="text-[#f0e4c8] text-base tracking-widest uppercase font-light mt-4">
            {t("eventBUI.tarak.subtitle")}
          </p>
        </div>
      </section>

      {/* ── BACK LINK ── */}
      <div className="bg-[#faf9f6] border-b border-[#e8dece] px-6 py-3">
        <div className="max-w-5xl mx-auto">
          <Link href="/events"
            className="inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            <ArrowLeft size={14} />
            {t("eventBUI.common.backEvents")}
          </Link>
        </div>
      </div>

      {/* ── HISTORIC SIGNIFICANCE BANNER ── */}
      <section className="relative py-10 px-6 overflow-hidden">
        <img
          src={`${b}images/tbm-banner-bg.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-8 text-center">
          {[
            { num: "705", label: t("eventBUI.tarak.stat0") },
            { num: "9", label: t("eventBUI.tarak.stat1") },
            { num: "100K+", label: t("eventBUI.tarak.stat2") },
            { num: "1", label: t("eventBUI.tarak.stat3") },
          ].map(({ num, label }) => (
            <div key={label} className="flex-1 min-w-[120px]">
              <div className="font-['Cormorant_Garamond'] text-4xl font-light text-white mb-1">{num}</div>
              <div className="text-white/70 text-xs uppercase tracking-[0.2em] leading-snug">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px flex-1 bg-[#e8dece]" />
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium whitespace-nowrap">{t("eventBUI.tarak.introEyebrow")}</p>
            <div className="h-px flex-1 bg-[#e8dece]" />
          </div>
          <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug mb-8">
            {t("eventBUI.tarak.introTitle")}
          </h2>
          <div className="space-y-5 text-[#4a3f32] text-base leading-[1.9]">
            <p>
              {t("eventBUI.tarak.intro0")}
            </p>
            <p>
              {t("eventBUI.tarak.intro1")}
            </p>
            <p>
              {t("eventBUI.tarak.intro2")}
            </p>
          </div>
        </div>
      </section>

      {/* ── WHAT IS TARAK BRAHMA ── */}
      <section className="bg-[#f4ede0] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-4">{t("eventBUI.tarak.scienceEyebrow")}</p>
              <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug mb-6">
                {t("eventBUI.tarak.whatTarak")}
              </h2>
              <div className="space-y-4 text-[#4a3f32] text-base leading-[1.9]">
                <p>
                  {t("eventBUI.tarak.science0")}
                </p>
                <p>
                  {t("eventBUI.tarak.science1Before")} <Link href="/lineage" className="text-[#9e731f] underline underline-offset-4 decoration-[#b8892a]/60 hover:text-[#6d4b15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8892a]">{t("eventBUI.tarak.lineageLink")}</Link>{t("eventBUI.tarak.science1After")}
                </p>
                <p>
                  {t("eventBUI.tarak.science2")}
                </p>
              </div>

            </div>

            {/* Right column: photo + PDF download */}
            <div className="flex flex-col gap-5">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={`${b}images/tbm-havan-kund.png`}
                  alt={t("eventBUI.tarak.havanAlt")}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* PDF Download card */}
              <div className="rounded-xl border border-[#d8cebb] bg-white/70 overflow-hidden shadow-sm">
                {/* PDF cover preview */}
                <a
                  href={`${b}downloads/shree-ram-tarak-brahma-mahayagya-book.pdf`}
                  download="Shree-Ram-Tarak-Brahma-Mahayagya-Book.pdf"
                  className="block group"
                >
                  <div className="bg-[#f0ece4] border-b border-[#d8cebb] flex items-center justify-center py-3 px-4 overflow-hidden">
                    <img
                      src={`${b}images/tbm-pdf-cover.png`}
                      alt={t("eventBUI.tarak.bookAlt")}
                      className="h-40 object-contain shadow-md rounded group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                </a>
                {/* Info + button */}
                <div className="p-4 flex items-start gap-3">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-[#f4ede0] border border-[#d8cebb] flex items-center justify-center mt-0.5">
                    <BookOpen size={14} className="text-[#b8892a]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#2c1a08] text-sm font-medium leading-snug mb-1">
                      {t("eventBUI.tarak.bookTitle")}
                    </p>
                    <p className="text-[#8a7860] text-xs leading-relaxed mb-3">
                      {t("eventBUI.tarak.bookDescription")} <span className="text-[#b8892a] font-medium">{t("eventBUI.tarak.bookLanguage")}</span>
                    </p>
                    <a
                      href={`${b}downloads/shree-ram-tarak-brahma-mahayagya-book.pdf`}
                      download="Shree-Ram-Tarak-Brahma-Mahayagya-Book.pdf"
                      className="inline-flex items-center gap-2 text-xs font-medium text-white bg-[#b8892a] hover:bg-[#9a6e1a] px-4 py-2 rounded-full transition-colors"
                    >
                      <Download size={13} />
                      {t("eventBUI.tarak.download")}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE MANDAP — AERIAL VIEWS ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-3">{t("eventBUI.tarak.mandapDate")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("eventBUI.tarak.mandapTitle")}
            </h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-2xl mx-auto leading-relaxed">
              {t("eventBUI.tarak.mandapDescription")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
              <img src={`${b}images/tbm-aerial-mandap-01.png`} alt={t("eventBUI.tarak.mandapAlt0")}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
              <img src={`${b}images/tbm-aerial-mandap-02.png`} alt={t("eventBUI.tarak.mandapAlt1")}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-video max-w-3xl mx-auto">
            <img src={`${b}images/tbm-aerial-mandap-03.png`} alt={t("eventBUI.tarak.mandapAlt2")}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <p className="text-center text-sm text-[#8a7860] mt-4 italic">
            {t("eventBUI.tarak.mandapCaption")}
          </p>
        </div>
      </section>

      {/* ── THE ANUSTHAN ── */}
      <section className="bg-[#f4ede0] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-4">{t("eventBUI.tarak.anusthanEyebrow")}</p>
              <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug mb-6">
                {t("eventBUI.tarak.anusthanTitle")}
              </h2>
              <div className="space-y-4 text-[#4a3f32] text-base leading-[1.9]">
                <p>
                  {t("eventBUI.tarak.anusthan0")}
                </p>
                <p>
                  {t("eventBUI.tarak.anusthan1")}
                </p>
                <p>
                  {t("eventBUI.tarak.anusthan2")}
                </p>
              </div>
            </div>
            {/* Pull-quote + stats */}
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl bg-white/60 border border-[#d8cebb] p-8">
                <p className="font-['Cormorant_Garamond'] text-xl text-[#2c1a08] italic font-light leading-relaxed mb-6">
                  {t("eventBUI.tarak.anusthanQuote")}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#b8892a] font-medium">— {t("eventBUI.common.guruName")}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-white border border-[#e8dece] p-5 text-center shadow-sm">
                  <p className="font-['Cormorant_Garamond'] text-4xl text-[#b8892a] font-light">1,000+</p>
                  <p className="text-[#6a5c48] text-xs uppercase tracking-wider mt-1">{t("eventBUI.tarak.anusthanStat0")}</p>
                </div>
                <div className="rounded-xl bg-white border border-[#e8dece] p-5 text-center shadow-sm">
                  <p className="font-['Cormorant_Garamond'] text-4xl text-[#b8892a] font-light">40</p>
                  <p className="text-[#6a5c48] text-xs uppercase tracking-wider mt-1">{t("eventBUI.tarak.anusthanStat1")}</p>
                </div>
                <div className="rounded-xl bg-white border border-[#e8dece] p-5 text-center shadow-sm col-span-2">
                  <p className="font-['Cormorant_Garamond'] text-4xl text-[#b8892a] font-light">Mahashivaratri → Janaki Navami</p>
                  <p className="text-[#6a5c48] text-xs uppercase tracking-wider mt-1">{t("eventBUI.tarak.anusthanStat2")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BHUMI PUJA ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-3">{t("eventBUI.tarak.beforeEyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("eventBUI.tarak.bhumiTitle")}
            </h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-2xl mx-auto leading-relaxed">
              {t("eventBUI.tarak.bhumiDescription")}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {["tbm-bhumi-puja-01.jpg","tbm-bhumi-puja-02.jpg","tbm-bhumi-puja-03.jpg","tbm-bhumi-puja-04.jpg"].map((src, i) => (
              <div key={src} className="rounded-2xl overflow-hidden shadow-lg group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={`${b}images/${src}`} alt={t("eventBUI.tarak.bhumiAlt", { count: i + 1 })}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="bg-white/70 px-4 py-3">
                  <p className="text-sm text-[#6a5c48] leading-relaxed">{t(`eventBUI.tarak.${GALLERY[11 + i].key}`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE CEREMONY ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-3">{t("eventBUI.tarak.ceremonyEyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("eventBUI.tarak.ceremonyTitle")}
            </h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-2xl mx-auto leading-relaxed">
              {t("eventBUI.tarak.ceremonyDescription")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
            {["tbm-saints-01.jpg","tbm-ceremony-stage.jpg","tbm-ceremony-stage-02.jpg"].map((src, i) => (
              <div key={src} className="rounded-2xl overflow-hidden shadow-lg group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={`${b}images/${src}`} alt={t("eventBUI.tarak.ceremonyImageAlt", { count: i + 1 })}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {["tbm-crowd-01.jpg","tbm-crowd-02.jpg"].map((src, i) => (
              <div key={src} className="rounded-2xl overflow-hidden shadow-lg group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={`${b}images/${src}`} alt={t("eventBUI.tarak.crowdImageAlt", { count: i + 1 })}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO ── */}
      <section className="bg-[#f4ede0] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-3">{t("eventBUI.tarak.watch")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("eventBUI.tarak.filmTitle")}
            </h2>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl aspect-video">
            <iframe
              src="https://www.youtube.com/embed/tSXvL6qA-xQ"
              title={t("eventBUI.tarak.filmTitle")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* ── NIGHT CEREMONY ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#b8892a]/40" />
              <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium">{t("eventBUI.tarak.nightEyebrow")}</p>
              <div className="h-px w-10 bg-[#b8892a]/40" />
            </div>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("eventBUI.tarak.nightTitle")}
            </h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-2xl mx-auto leading-relaxed">
              {t("eventBUI.tarak.nightDescription")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl overflow-hidden shadow-2xl group">
              <div className="aspect-video overflow-hidden">
                <img src={`${b}images/tbm-night-fire.jpg`} alt={t("eventBUI.tarak.nightAlt0")}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl group">
              <div className="aspect-video overflow-hidden">
                <img src={`${b}images/tbm-night-crowd.jpg`} alt={t("eventBUI.tarak.nightAlt1")}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING QUOTE ── */}
      <section className="relative py-24 px-6 overflow-hidden">
        <img
          src={`${b}images/tbm-quote-bg.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/72" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="w-12 h-px bg-[#b8892a]/70 mx-auto mb-8" />
          <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl text-[#f0e8d8] font-light italic leading-relaxed mb-8">
            {t("eventBUI.tarak.closingQuote")}
          </p>
          <cite className="text-xs uppercase tracking-[0.3em] text-[#e8c56a] not-italic font-medium">
            {t("eventBUI.common.guruName")}
          </cite>
          <div className="w-12 h-px bg-[#b8892a]/70 mx-auto mt-8" />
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
          <Link href="/events/historic/covid-anusthan"
            className="sm:ml-auto inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            {t("eventBUI.tarak.next")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
