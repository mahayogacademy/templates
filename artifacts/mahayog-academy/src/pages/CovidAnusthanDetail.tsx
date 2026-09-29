import Nav from "@/components/Nav";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, Flame, Leaf, Sun } from "lucide-react";

const b = import.meta.env.BASE_URL;

const PURPOSES = [
  { icon: Flame, key: "protection" },
  { icon: Leaf, key: "healing" },
  { icon: Sun, key: "preservation" },
];

const PILLARS = ["diet", "routine", "discipline"];

const GUIDELINES = Array.from({ length: 9 }, (_, index) => index);
const KEY_HERBS = Array.from({ length: 15 }, (_, index) => index);

export default function CovidAnusthanDetail() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#faf9f6] font-['Inter']">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={`${b}images/covid-anusthan-hero.png`}
            alt={t("covidUI.hero.alt")}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f05]/70 via-[#2c1a08]/40 to-[#faf9f6]" />
        </div>
        <div className="relative z-10 text-center px-6">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#e8c56a]/60" />
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#e8c56a" strokeWidth="1.5" fill="none" />
            </svg>
            <div className="h-px w-10 bg-[#e8c56a]/60" />
          </div>
          <p className="text-[#e8c56a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("covidUI.hero.eyebrow")}</p>
          <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-light text-white leading-tight">
            {t("covidUI.hero.title")}
          </h1>
          <p className="text-[#f0e4c8] text-base tracking-widest uppercase font-light mt-4">
            {t("covidUI.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── BACK LINK ── */}
      <div className="bg-[#faf9f6] border-b border-[#e8dece] px-6 py-3">
        <div className="max-w-5xl mx-auto">
          <Link href="/events">
            <span className="inline-flex items-center gap-2 text-sm text-[#7a6e5a] hover:text-[#b8892a] transition-colors cursor-pointer font-medium">
              <ArrowLeft size={15} />
              {t("covidUI.navigation.back")}
            </span>
          </Link>
        </div>
      </div>

      {/* ── STATS BANNER ── */}
      <section className="bg-[#1a0c03] py-10 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {["days", "schedule", "period", "broadcast"].map((key, index) => (
            <div key={key}>
              <p className="font-['Cormorant_Garamond'] text-3xl md:text-4xl text-[#e8c56a] font-light whitespace-nowrap">{t(`covidUI.stats.values.${index}`)}</p>
              <p className="text-white/60 text-xs uppercase tracking-wider mt-1">{t(`covidUI.stats.labels.${index}`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTEXT ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-[#e8dece]" />
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium whitespace-nowrap">{t("covidUI.context.eyebrow")}</p>
            <div className="h-px flex-1 bg-[#e8dece]" />
          </div>
          <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug mb-8 text-center">
            {t("covidUI.context.title")}
          </h2>
          <div className="space-y-5 text-[#4a3f32] text-base leading-[1.9]">
            {[0, 1, 2].map(index => <p key={index}>{t(`covidUI.context.paragraphs.${index}`)}</p>)}
            <p className="text-[#6a5c48] italic border-l-2 border-[#b8892a]/40 pl-4">
              {t("covidUI.context.note")}
            </p>
          </div>
        </div>
      </section>

      {/* ── THREE PURPOSES ── */}
      <section className="bg-[#f4ede0] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-3">{t("covidUI.purposes.eyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("covidUI.purposes.title")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PURPOSES.map(({ icon: Icon, key }) => (
              <div key={key} className="bg-white/70 rounded-2xl border border-[#d8cebb] p-8 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-[#f4ede0] border border-[#d8cebb] flex items-center justify-center mb-5">
                  <Icon size={18} className="text-[#b8892a]" />
                </div>
                <h3 className="font-['Cormorant_Garamond'] text-xl text-[#2c1a08] font-light mb-3 leading-snug">{t(`covidUI.purposes.items.${key}.title`)}</h3>
                <p className="text-[#6a5c48] text-sm leading-relaxed">{t(`covidUI.purposes.items.${key}.body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THREE PILLARS ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-3">{t("covidUI.pillars.eyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("covidUI.pillars.title")}
            </h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-xl mx-auto leading-relaxed">
              {t("covidUI.pillars.description")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((key, index) => (
              <div key={key} className="relative rounded-2xl border border-[#e8dece] bg-white/50 p-8 shadow-sm">
                <div className="absolute top-0 left-8 -translate-y-1/2 bg-[#b8892a] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {index + 1}
                </div>
                <h3 className="font-['Cormorant_Garamond'] text-2xl text-[#2c1a08] font-light mb-3">{t(`covidUI.pillars.items.${key}.title`)}</h3>
                <p className="text-[#6a5c48] text-sm leading-relaxed">{t(`covidUI.pillars.items.${key}.description`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── YOUTUBE PLAYLIST ── */}
      <section className="bg-[#f4ede0] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-3">{t("covidUI.playlist.eyebrow")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug">
              {t("covidUI.playlist.title")}
            </h2>
            <p className="text-[#6a5c48] text-base mt-4 max-w-xl mx-auto leading-relaxed">
              {t("covidUI.playlist.description")}
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl aspect-video">
            <iframe
              src="https://www.youtube.com/embed/videoseries?list=PLVoaXKRxO25oK0Qr2_YCdhZpzj0FXvG6b"
              title={t("covidUI.playlist.iframeTitle")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          <p className="text-center text-sm text-[#8a7860] mt-4 italic">
            {t("covidUI.playlist.caption")}
          </p>
        </div>
      </section>

      {/* ── GUIDELINES ── */}
      <section className="bg-[#faf9f6] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#b8892a] font-medium mb-4">{t("covidUI.guidelines.eyebrow")}</p>
              <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2c1a08] leading-snug mb-6">
                {t("covidUI.guidelines.title")}
              </h2>
              <p className="text-[#6a5c48] text-base leading-relaxed mb-8">
                {t("covidUI.guidelines.description")}
              </p>
              <ul className="space-y-3">
                {GUIDELINES.map(index => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1 shrink-0 w-5 h-5 rounded-full border border-[#b8892a]/50 bg-[#f4ede0] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b8892a]" />
                    </span>
                    <p className="text-[#4a3f32] text-sm leading-relaxed">{t(`covidUI.guidelines.rules.${index}`)}</p>
                  </li>
                ))}
              </ul>
            </div>
            {/* Herbs image + list */}
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={`${b}images/covid-anusthan-herbs.png`}
                  alt={t("covidUI.herbs.alt")}
                  className="w-full object-cover"
                />
              </div>
              <div className="rounded-2xl border border-[#d8cebb] bg-[#f4ede0] p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#b8892a] font-medium mb-4">{t("covidUI.herbs.title")}</p>
                <div className="flex flex-wrap gap-2">
                  {KEY_HERBS.map(index => (
                    <span
                      key={index}
                      className="text-xs text-[#4a3f32] bg-white/70 border border-[#e8dece] rounded-full px-3 py-1"
                    >
                      {t(`covidUI.herbs.items.${index}`)}
                    </span>
                  ))}
                </div>
                <p className="text-[#8a7860] text-xs mt-4 italic leading-relaxed">
                  {t("covidUI.herbs.note")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING QUOTE ── */}
      <section className="relative py-24 px-6 overflow-hidden">
        <img
          src={`${b}images/covid-anusthan-hero.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/72" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="w-12 h-px bg-[#b8892a]/70 mx-auto mb-8" />
          <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl text-[#f0e8d8] font-light italic leading-relaxed mb-8">
            {t("covidUI.closing.quote")}
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-[#e8c56a] font-medium mb-8">{t("covidUI.closing.attribution")}</p>
          <div className="w-12 h-px bg-[#b8892a]/70 mx-auto" />
        </div>
      </section>

      {/* ── FOOTER NAV ── */}
      <section className="bg-[#faf9f6] py-12 px-6 border-t border-[#e8dece]">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link href="/events#historic"
            className="inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            <ArrowLeft size={14} />
            {t("covidUI.navigation.allHistoric")}
          </Link>
          <Link href="/events/historic/atirudri-mahayagya"
            className="sm:ml-auto inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            {t("covidUI.navigation.next")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}