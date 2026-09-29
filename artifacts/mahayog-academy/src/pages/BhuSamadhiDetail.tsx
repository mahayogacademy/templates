import { useState } from "react";
import { Link } from "wouter";
import Nav from "@/components/Nav";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const b = import.meta.env.BASE_URL;

// Each step in the 2008 Chataradham Bhu-Samadhi sequence
const SEQUENCE_2008 = [
  {
    src: "bs2008-01-pit-prepared.jpg",
    step: "1",
    label: "sequence2008.0.label",
    caption: "sequence2008.0.caption",
  },
  {
    src: "bs2008-02-media-meeting.jpg",
    step: "2",
    label: "sequence2008.1.label",
    caption: "sequence2008.1.caption",
  },
  {
    src: "bs2008-03-entering-pit.jpg",
    step: "3",
    label: "sequence2008.2.label",
    caption: "sequence2008.2.caption",
  },
  {
    src: "bs2008-04-lying-in-pit.jpg",
    step: "4",
    label: "sequence2008.3.label",
    caption: "sequence2008.3.caption",
  },
  {
    src: "bs2008-05-last-seen.jpg",
    step: "5",
    label: "sequence2008.4.label",
    caption: "sequence2008.4.caption",
  },
  {
    src: "bs2008-06-covering.jpg",
    step: "6",
    label: "sequence2008.5.label",
    caption: "sequence2008.5.caption",
  },
  {
    src: "bs2008-07-sand-spread.jpg",
    step: "7",
    label: "sequence2008.6.label",
    caption: "sequence2008.6.caption",
  },
  {
    src: "bs2008-08-barley-sowed.jpg",
    step: "8",
    label: "sequence2008.7.label",
    caption: "sequence2008.7.caption",
  },
  {
    src: "bs2008-09-barley-mound.jpg",
    step: "9",
    label: "sequence2008.8.label",
    caption: "sequence2008.8.caption",
  },
  {
    src: "bs2008-10-barley-grown.jpg",
    step: "10",
    label: "sequence2008.9.label",
    caption: "sequence2008.9.caption",
  },
  {
    src: "bs2008-11-barley-inspected.jpg",
    step: "11",
    label: "sequence2008.10.label",
    caption: "sequence2008.10.caption",
  },
  {
    src: "bs2008-12-cutting-straw.jpg",
    step: "12",
    label: "sequence2008.11.label",
    caption: "sequence2008.11.caption",
  },
  {
    src: "bs2008-13-removing-sand.jpg",
    step: "13",
    label: "sequence2008.12.label",
    caption: "sequence2008.12.caption",
  },
  {
    src: "bs2008-14-lid-removed.jpg",
    step: "14",
    label: "sequence2008.13.label",
    caption: "sequence2008.13.caption",
  },
  {
    src: "bs2008-15-pit-open.jpg",
    step: "15",
    label: "sequence2008.14.label",
    caption: "sequence2008.14.caption",
  },
  {
    src: "bs2008-16-lamp-offering.jpg",
    step: "16",
    label: "sequence2008.15.label",
    caption: "sequence2008.15.caption",
  },
  {
    src: "bs2008-17-emerging.jpg",
    step: "17",
    label: "sequence2008.16.label",
    caption: "sequence2008.16.caption",
  },
  {
    src: "bs2008-18-after-care.jpg",
    step: "18",
    label: "sequence2008.17.label",
    caption: "sequence2008.17.caption",
  },
  {
    src: "bs2008-19-crowd.jpg",
    step: "19",
    label: "sequence2008.18.label",
    caption: "sequence2008.18.caption",
  },
  {
    src: "bs2008-20-blessings.jpg",
    step: "20",
    label: "sequence2008.19.label",
    caption: "sequence2008.19.caption",
  },
  {
    src: "bs2008-21-vigil-prayers.jpg",
    step: "·",
    label: "sequence2008.20.label",
    caption: "sequence2008.20.caption",
  },
  {
    src: "bs2008-22-crowd-outside.jpg",
    step: "·",
    label: "sequence2008.21.label",
    caption: "sequence2008.21.caption",
  },
  {
    src: "bs2008-23-recognition-1.jpg",
    step: "·",
    label: "sequence2008.22.label",
    caption: "sequence2008.22.caption",
  },
  {
    src: "bs2008-25-recognition-3.jpg",
    step: "·",
    label: "sequence2008.23.label",
    caption: "sequence2008.23.caption",
  },
];

const RECOGNITION_BY_ELDERS_2008 = {
  src: "bs2008-24-recognition-2.jpg",
  step: "·",
  label: "sequence2008.24.label",
  caption: "sequence2008.24.caption",
};

type PhotoRecord = { src: string; step: string; label: string; caption: string };
type AdditionalPhoto = { src: string; alt?: string; step?: string; label?: string; caption?: string };

function PhotoCard({ item, additionalPhotos = [] }: { item: PhotoRecord; additionalPhotos?: AdditionalPhoto[] }) {
  const { t } = useTranslation();
  const [slide, setSlide] = useState(0);
  const photoCount = additionalPhotos.length + 1;
  const current = { ...item, ...(slide === 0 ? {} : additionalPhotos[slide - 1]) };
  const label = t(`bhuUI.${current.label}`);

  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
        <img
          src={`${b}images/${current.src}`}
          alt={current.alt ? t(`bhuUI.${current.alt}`) : label}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-[#b8892a]/90 text-white text-xs font-['Inter'] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
          {current.step}
        </div>
        {photoCount > 1 && (
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setSlide((s) => (s - 1 + photoCount) % photoCount)}
              aria-label={t("bhuUI.previousPhoto", { label: t(`bhuUI.${item.label}`) })}
              className="rounded-full bg-white/90 p-2 text-[#2e1f0e] shadow-md hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8892a]"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="rounded-full bg-[#2e1f0e]/80 px-3 py-1 text-xs text-white" aria-live="polite">
              {slide + 1} / {photoCount}
            </span>
            <button
              type="button"
              onClick={() => setSlide((s) => (s + 1) % photoCount)}
              aria-label={t("bhuUI.nextPhoto", { label: t(`bhuUI.${item.label}`) })}
              className="rounded-full bg-white/90 p-2 text-[#2e1f0e] shadow-md hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8892a]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
      <div className="pt-3 px-1">
        <p className="font-['Cormorant_Garamond'] text-lg text-[#2e1f0e] font-semibold leading-snug mb-1">{label}</p>
        <p className="font-['Inter'] text-sm text-[#6a5c48] leading-relaxed">{current.caption ? t(`bhuUI.${current.caption}`) : null}</p>
      </div>
    </div>
  );
}

// Complete 2017 Pokhara Bhu-Samadhi sequence
const SEQUENCE_2017 = [
  {
    src: "bs2017-03-procession.jpg",
    step: "1",
    label: "sequence2017.0.label",
    caption: "sequence2017.0.caption",
  },
  {
    src: "bs2017-04-banner-march.jpg",
    step: "2",
    label: "sequence2017.1.label",
    caption: "sequence2017.1.caption",
  },
  {
    src: "bs2017-05-press-briefing.jpg",
    step: "3",
    label: "sequence2017.2.label",
    caption: "sequence2017.2.caption",
  },
  {
    src: "bs2017-06-gurudev-greeting.jpg",
    step: "4",
    label: "sequence2017.3.label",
    caption: "sequence2017.3.caption",
  },
  {
    src: "bs2017-07-conch-in-pit.jpg",
    step: "5",
    label: "sequence2017.4.label",
    caption: "sequence2017.4.caption",
  },
  {
    src: "bs2017-08-lying-in-chamber.jpg",
    step: "6",
    label: "sequence2017.5.label",
    caption: "sequence2017.5.caption",
  },
  {
    src: "bs2017-09-media-witness.jpg",
    step: "7",
    label: "sequence2017.6.label",
    caption: "sequence2017.6.caption",
  },
  {
    src: "bs2017-10-sealing.jpg",
    step: "8",
    label: "sequence2017.7.label",
    caption: "sequence2017.7.caption",
  },
  {
    src: "bs2017-11-earth-mound.jpg",
    step: "9",
    label: "sequence2017.8.label",
    caption: "sequence2017.8.caption",
  },
  {
    src: "bs2017-12-night-vigil.jpg",
    step: "·",
    label: "sequence2017.9.label",
    caption: "sequence2017.9.caption",
  },
  {
    src: "bs2017-13-kirtan-vigil.jpg",
    step: "·",
    label: "sequence2017.10.label",
    caption: "sequence2017.10.caption",
  },
  {
    src: "bs2017-14-kirtan-puja.jpg",
    step: "·",
    label: "sequence2017.11.label",
    caption: "sequence2017.11.caption",
  },
  {
    src: "bs2017-15-recitation.jpg",
    step: "·",
    label: "sequence2017.12.label",
    caption: "sequence2017.12.caption",
  },
  {
    src: "bs2017-16-barley-media.jpg",
    step: "10",
    label: "sequence2017.13.label",
    caption: "sequence2017.13.caption",
  },
  {
    src: "bs2017-17-barley-closeup.jpg",
    step: "11",
    label: "sequence2017.14.label",
    caption: "sequence2017.14.caption",
  },
  {
    src: "bs2017-18-opening-pit.jpg",
    step: "12",
    label: "sequence2017.15.label",
    caption: "sequence2017.15.caption",
  },
  {
    src: "bs2017-19-emergence-seated.jpg",
    step: "13",
    label: "sequence2017.16.label",
    caption: "sequence2017.16.caption",
  },
  {
    src: "bs2017-20-conch-emergence.jpg",
    step: "14",
    label: "sequence2017.17.label",
    caption: "sequence2017.17.caption",
  },
  {
    src: "bs2017-21-ecg-check.jpg",
    step: "15",
    label: "sequence2017.18.label",
    caption: "sequence2017.18.caption",
  },
  {
    src: "bs2017-22-ecg-result.jpg",
    step: "16",
    label: "sequence2017.19.label",
    caption: "sequence2017.19.caption",
  },
  {
    src: "bs2017-01-emergence.jpg",
    step: "·",
    label: "sequence2017.20.label",
    caption: "sequence2017.20.caption",
  },
  {
    src: "bs2017-02-darshan-crowd.jpg",
    step: "·",
    label: "sequence2017.21.label",
    caption: "sequence2017.21.caption",
  },
];

const DARSHAN_2016_EXTRA_PHOTOS: AdditionalPhoto[] = [
  {
    src: "bs2016-darshan-gathering.jpg",
    alt: "darshanExtra0",
  },
  {
    src: "bs2016-darshan-tree-view.jpg",
    alt: "darshanExtra1",
  },
];

interface GalleryProps {
  year: string;
  place: string;
  heading: string;
  body: string;
  previewSrcs: string[];
  bgColor: string;
  children: React.ReactNode;
}

function GallerySection({ year, place, heading, body, previewSrcs, bgColor, children }: GalleryProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const rotations = [-7, 1, 9];
  const offsets = [0, 56, 112];
  const tops = [14, 0, 14];
  return (
    <section className={`${bgColor} py-4 px-6`}>
      <div className="max-w-5xl mx-auto">
        {/* ── Trigger card ── */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full group text-left"
          aria-expanded={open}
        >
          <div className="flex flex-col sm:flex-row items-start gap-8 bg-white/70 rounded-2xl px-7 py-7 shadow-sm border border-[#e8dece] group-hover:border-[#c9a96e] group-hover:shadow-md transition-all duration-300">
            {/* Left: text */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-baseline gap-3 mb-1">
                <span className="font-['Cormorant_Garamond'] text-5xl text-[#b8892a] font-light leading-none">{year}</span>
                <span className="text-[#8a7860] font-['Inter'] text-xs uppercase tracking-[0.22em]">{t(`bhuUI.${place}`)}</span>
              </div>
              <h2 className="font-['Cormorant_Garamond'] text-2xl text-[#2e1f0e] font-semibold mb-3">{t(`bhuUI.${heading}`)}</h2>
              <div className="h-px bg-[#e8dece] mb-4 max-w-xs" />
              <p className="font-['Inter'] text-[#5a4f40] text-sm leading-[1.85] mb-6 max-w-xl">{t(`bhuUI.${body}`)}</p>
              <span className={`inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-full border transition-all duration-200
                ${open
                  ? "bg-[#3d3020] text-white border-[#3d3020]"
                  : "bg-[#b8892a] text-white border-[#b8892a] group-hover:bg-[#9a6e1a] group-hover:border-[#9a6e1a]"
                }`}>
                {open ? t("bhuUI.closeRecord") : t("bhuUI.revealRecord")} →
              </span>
            </div>
            {/* Right: fanned photo preview + chevron */}
            <div className="relative h-36 w-72 flex-shrink-0 hidden sm:block self-center">
              {previewSrcs.slice(0, 3).map((src, i) => (
                <img
                  key={src}
                  src={`${b}images/${src}`}
                  alt=""
                  aria-hidden="true"
                  className="absolute w-32 h-24 object-cover rounded-lg shadow-md transition-all duration-500 group-hover:scale-105"
                  style={{ transform: `rotate(${rotations[i]}deg)`, left: offsets[i], top: tops[i] }}
                />
              ))}
              <div className="absolute bottom-0 right-0 bg-white/80 rounded-full p-1.5 shadow-sm">
                <ChevronDown
                  size={18}
                  className={`text-[#b8892a] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                />
              </div>
            </div>
          </div>
        </button>

        {/* ── Expandable grid ── */}
        <div
          className={`overflow-hidden transition-all duration-700 ease-in-out ${
            open ? "opacity-100 mt-8" : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

export default function BhuSamadhiDetail() {
  const { t } = useTranslation();
  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <img
          src={`${b}images/bs2008-17-emerging.jpg`}
          alt={t("bhuUI.heroAlt")}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 25%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-12 max-w-5xl mx-auto w-full">
          <span className="text-xs uppercase tracking-[0.3em] text-[#e8c56a] font-medium block mb-3">
            {t("bhuUI.heroEyebrow")}
          </span>
          <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl font-light text-white leading-tight">
            <em>{t("bhuUI.heroTitle")}</em>
          </h1>
          <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl text-white/80 font-light mt-2 leading-snug">
            {t("bhuUI.heroSubtitle")}
          </p>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="bg-[#faf9f6] pt-16 pb-10 px-6">
        <div className="max-w-3xl mx-auto">
          <Link href="/events"
            className="inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors mb-10">
            <ArrowLeft size={14} />
            {t("bhuUI.backEvents")}
          </Link>

          <div className="h-px bg-[#e8dece] mb-10" />

          <blockquote className="font-['Cormorant_Garamond'] text-2xl md:text-3xl text-[#b8892a] font-light italic leading-relaxed mb-10 border-l-2 border-[#b8892a]/40 pl-6">
            {t("bhuUI.introQuote")}
          </blockquote>

          <div className="space-y-6 font-['Inter'] text-[#4a3f32] text-base leading-[1.9]">
            <p>
              {t("bhuUI.intro0")}
            </p>
            <p>
              {t("bhuUI.intro1")}
            </p>
            <p>
              {t("bhuUI.intro2")}
            </p>
            <p>
              {t("bhuUI.intro3")}
            </p>
          </div>
        </div>
      </section>

      <GallerySection
        year="2008"
        place="placeChataradham"
        heading="headingChataradham"
        body="record2008"
        previewSrcs={["bs2008-03-entering-pit.jpg", "bs2008-10-barley-grown.jpg", "bs2008-17-emerging.jpg"]}
        bgColor="bg-[#f4ede0]"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEQUENCE_2008.map((item) => (
            <PhotoCard
              key={item.src}
              item={item}
              additionalPhotos={item.label === "sequence2008.22.label" ? [RECOGNITION_BY_ELDERS_2008] : undefined}
            />
          ))}
        </div>
      </GallerySection>

      <GallerySection
        year="2015"
        place="placeChataradham"
        heading="headingChataradham"
        body="record2015"
        previewSrcs={["bs2015-03-barley-harvest.jpg", "bs2015-02-inspection.jpg", "bs2015-01-in-chamber.jpg"]}
        bgColor="bg-[#f4ede0]"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { src: "bs2015-01-in-chamber.jpg", label: "sequence2015.0.label", caption: "sequence2015.0.caption" },
            { src: "bs2015-02-inspection.jpg", label: "sequence2015.1.label", caption: "sequence2015.1.caption" },
            { src: "bs2015-03-barley-harvest.jpg", label: "sequence2015.2.label", caption: "sequence2015.2.caption" },
          ].map((item) => (
            <div key={item.src} className="group">
              <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
                <img src={`${b}images/${item.src}`} alt={t(`bhuUI.${item.label}`)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="pt-3 px-1">
                <p className="font-['Cormorant_Garamond'] text-lg text-[#2e1f0e] font-semibold leading-snug mb-1">{t(`bhuUI.${item.label}`)}</p>
                <p className="font-['Inter'] text-sm text-[#6a5c48] leading-relaxed">{t(`bhuUI.${item.caption}`)}</p>
              </div>
            </div>
          ))}
        </div>
      </GallerySection>

      <GallerySection
        year="2016"
        place="placePokhara"
        heading="headingPokhara"
        body="record2016"
        previewSrcs={["bs2017-08-lying-in-chamber.jpg", "bs2017-17-barley-closeup.jpg", "bs2017-02-darshan-crowd.jpg"]}
        bgColor="bg-[#f4ede0]"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEQUENCE_2017.map((item) => (
            <PhotoCard
              key={item.src}
              item={item}
            additionalPhotos={item.label === "sequence2017.21.label" ? DARSHAN_2016_EXTRA_PHOTOS : undefined}
            />
          ))}
        </div>
      </GallerySection>

      {/* ── VIDEO ── */}
      <section className="bg-[#f4ede0] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#b8892a]/40" />
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium">{t("bhuUI.asWitnessed")}</p>
            <div className="h-px w-10 bg-[#b8892a]/40" />
          </div>
          <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl font-light text-[#2e1f0e] text-center mb-8 leading-snug">
            {t("bhuUI.livingRecord")}
          </h2>
          <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl" style={{ paddingBottom: "56.25%" }}>
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/gNbOUpM3e3M"
              title={t("bhuUI.videoTitle")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ── CLOSING REFLECTION ── */}
      <section className="relative py-24 px-6 overflow-hidden">
        <img
          src={`${b}images/bhu-samadhi-closing-bg.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="w-12 h-px bg-[#b8892a]/70 mx-auto mb-8" />
          <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl text-[#f0e8d8] font-light italic leading-relaxed mb-8">
            {t("bhuUI.closingQuote")}
          </p>
          <div className="w-12 h-px bg-[#b8892a]/70 mx-auto" />
        </div>
      </section>

      {/* ── FOOTER NAV ── */}
      <section className="bg-[#faf9f6] py-12 px-6 border-t border-[#e8dece]">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link href="/events#historic"
            className="inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            <ArrowLeft size={14} />
            {t("bhuUI.allHistoricEvents")}
          </Link>
          <Link href="/events/historic/tarak-brahma-mahayagya"
            className="sm:ml-auto inline-flex items-center gap-2 text-sm text-[#8a7860] hover:text-[#b8892a] transition-colors">
            {t("bhuUI.nextEvent")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
