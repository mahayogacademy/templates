import Nav from "@/components/Nav";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const b = import.meta.env.BASE_URL;

const PROGRAM_ELEMENTS = [
  { title: "Kalas Yatra", desc: "The sacred procession of ceremonial water vessels, a purifying rite that opens the nine-day ceremony and consecrates the ground." },
  { title: "Vastu Pujan", desc: "Worship of the divine presence in the space itself, sanctifying the Pashupatinath premises for the full duration of the Mahayagya." },
  { title: "Sri Rudraprashanam", desc: "Continuous recitation of the Rudraprashanam (the supreme Vedic hymn to Lord Shiva) by a team of trained Vedic pandits throughout all nine days." },
  { title: "Non-Stop Rudrabhisheka", desc: "Unbroken sacred abhishekam of the Shiva lingam with panchamrit, sacred waters, and Vedic offerings across all the divine madhabs of the temple." },
  { title: "Shiva Mantra Chanting", desc: "Collective chanting of the most powerful Vedic mantras to Lord Shiva, generating an unbroken field of sacred sound across the nine days." },
  { title: "Satsang & Darshan of Saints", desc: "Rare opportunity for darshan of and satsang with assembled sages, saints, and Mahayogi Siddhababa himself (transmissions not ordinarily available)." },
  { title: "Prasadam & Panchamrit", desc: "Daily distribution of sanctified food offerings and the five sacred substances (milk, curd, honey, ghee, and sugar) blessed through the ceremony." },
];

const GALLERY = [
  { src: "atirudri-ceremony-1.jpg", alt: "Hundreds of devotees gathered under the ceremony tent at Pashupatinath" },
  { src: "atirudri-ceremony-4.jpg", alt: "Participants with copper vessels assembled for the Rudrabhisheka" },
  { src: "atirudri-ceremony-2.jpg", alt: "Vedic pandits and students in continuous recitation of the Rudraprashanam" },
  { src: "atirudri-ceremony-3.jpg", alt: "Women devotees in saffron sarees, vessels ready for ceremonial offerings" },
];

export default function AtirudriDetail() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#faf9f6] font-['Inter']">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/atirudri-hero.png`}
            alt={t("eventAUI.atirudri.alt.templeKathmandu")}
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
          <p className="text-[#e8c56a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("eventAUI.atirudri.heroLocation")}</p>
          <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-light text-white leading-tight">
            {t("eventAUI.atirudri.title")}
          </h1>
          <p className="text-[#f0e4c8] text-base tracking-widest uppercase font-light mt-4">
            {t("eventAUI.atirudri.subtitle")}
          </p>
        </div>
      </section>

      {/* ── BACK LINK ── */}
      <div className="bg-[#faf9f6] border-b border-[#e8dece] px-6 py-3">
        <div className="max-w-5xl mx-auto">
          <Link href="/events">
            <span className="inline-flex items-center gap-2 text-sm text-[#7a6e5a] hover:text-[#b8892a] transition-colors cursor-pointer font-medium">
              <ArrowLeft size={15} />
              {t("eventAUI.common.backToEvents")}
            </span>
          </Link>
        </div>
      </div>

      {/* ── STATS BANNER ── */}
      <section className="bg-[#1a0c03] py-10 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "9", label: t("eventAUI.atirudri.stats.days") },
            { value: "14,641", label: t("eventAUI.atirudri.stats.cycles") },
            { value: t("eventAUI.atirudri.stats.dateRange"), label: t("eventAUI.atirudri.stats.year") },
            { value: t("eventAUI.atirudri.stats.first"), label: t("eventAUI.atirudri.stats.site") },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="font-['Cormorant_Garamond'] text-3xl md:text-4xl text-[#e8c56a] font-light whitespace-nowrap">{value}</p>
              <p className="text-white/60 text-xs uppercase tracking-wider mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY: RUDRAKOP ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-[#e8dece]" />
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium whitespace-nowrap">{t("eventAUI.atirudri.context.eyebrow")}</p>
            <div className="h-px flex-1 bg-[#e8dece]" />
          </div>
          <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug mb-8 text-center">
            {t("eventAUI.atirudri.context.title")}
          </h2>
          <div className="space-y-5 text-[#4a3f32] text-base leading-[1.9]">
            <p>
              {t("eventAUI.atirudri.context.p1")}
            </p>
            <p>
              {t("eventAUI.atirudri.context.p2")}
            </p>
            <p>
              {t("eventAUI.atirudri.context.p3")}
            </p>
            <p className="text-[#6a5c48] italic border-l-2 border-[#b8892a]/40 pl-4">
              {t("eventAUI.atirudri.context.quote")}
            </p>
          </div>
        </div>
      </section>

      {/* ── WHAT IS ATIRUDRA ── */}
      <section className="bg-[#f4ede0] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-4">{t("eventAUI.atirudri.definition.eyebrow")}</p>
              <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug mb-6">
                {t("eventAUI.atirudri.definition.title")}
              </h2>
              <div className="space-y-4 text-[#4a3f32] text-base leading-[1.9]">
                <p>
                  {t("eventAUI.atirudri.definition.p1")}
                </p>
                <p>
                  {t("eventAUI.atirudri.definition.p2")}
                </p>
                <p>
                  {t("eventAUI.atirudri.definition.p3")}
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={`${b}images/atirudri-shivalingam.jpg`}
                alt={t("eventAUI.atirudri.alt.shivalingam")}
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── PASHUPATINATH ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl overflow-hidden shadow-xl aspect-video">
                <img
                  src={`${b}images/atirudri-hero.png`}
                  alt={t("eventAUI.atirudri.alt.bagmatiTemple")}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img
                    src={`${b}images/atirudri-pashupati-2.png`}
                    alt={t("eventAUI.atirudri.alt.puja")}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3]">
                  <img
                    src={`${b}images/atirudri-pashupati-3.png`}
                    alt={t("eventAUI.atirudri.alt.aarti")}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-4">{t("eventAUI.atirudri.site.eyebrow")}</p>
              <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug mb-6">
                {t("eventAUI.atirudri.site.title")}
              </h2>
              <div className="space-y-4 text-[#4a3f32] text-base leading-[1.9]">
                <p>
                  {t("eventAUI.atirudri.site.p1")}
                </p>
                <p>
                  {t("eventAUI.atirudri.site.p2")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAM ELEMENTS ── */}
      <section className="bg-[#f4ede0] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-3">{t("eventAUI.atirudri.program.eyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("eventAUI.atirudri.program.title")}
            </h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-xl mx-auto leading-relaxed">
              {t("eventAUI.atirudri.program.description")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROGRAM_ELEMENTS.map(({ title, desc }, i) => (
              <div key={title} className="bg-white/70 rounded-2xl border border-[#d8cebb] p-6 flex gap-4 items-start shadow-sm">
                <div className="shrink-0 w-8 h-8 rounded-full bg-[#f4ede0] border border-[#d8cebb] flex items-center justify-center mt-0.5">
                  <span className="font-['Cormorant_Garamond'] text-sm text-[#b8892a] font-semibold">{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-['Cormorant_Garamond'] text-lg text-[#2c1a08] font-light mb-2 leading-snug">{t(`eventAUI.atirudri.program.items.${i}.title`)}</h3>
                  <p className="text-[#6a5c48] text-sm leading-relaxed">{t(`eventAUI.atirudri.program.items.${i}.desc`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY (PLACEHOLDERS) ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-3">{t("eventAUI.atirudri.gallery.eyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("eventAUI.atirudri.gallery.title")}
            </h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-xl mx-auto leading-relaxed">
              {t("eventAUI.atirudri.gallery.description")}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {GALLERY.map(({ src }, i) => (
              <div key={src} className="rounded-2xl overflow-hidden shadow-lg group aspect-[4/3]">
                <img
                  src={`${b}images/${src}`}
                  alt={t(`eventAUI.atirudri.gallery.alt.${i}`)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING QUOTE ── */}
      <section className="relative py-24 px-6 overflow-hidden">
        <img
          src={`${b}images/atirudri-abhishekam.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/72" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="w-12 h-px bg-[#b8892a]/70 mx-auto mb-8" />
          <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl text-[#f0e8d8] font-light italic leading-relaxed mb-8">
            {t("eventAUI.atirudri.quote")}
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-[#e8c56a] font-medium mb-8">{t("eventAUI.common.siddhababa")}</p>
          <div className="w-12 h-px bg-[#b8892a]/70 mx-auto" />
        </div>
      </section>

      {/* ── FOOTER NAV ── */}
      <section className="bg-[#faf9f6] py-12 px-6 border-t border-[#e8dece]">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link href="/events#historic"
            className="inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            <ArrowLeft size={14} />
            {t("eventAUI.common.allHistoricEvents")}
          </Link>
          <Link href="/events/historic/ramarchan-mahayagya"
            className="sm:ml-auto inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            {t("eventAUI.atirudri.next")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
