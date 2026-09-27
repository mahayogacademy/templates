import { useTranslation } from "react-i18next";

const b = import.meta.env.BASE_URL;

export default function CentersAndAshrams() {
  const { t } = useTranslation();
  const nepalOthers = (t("ashram.centers.nepalOthers", { returnObjects: true }) as { city: string; note: string }[]) ?? [];
  const international = (t("ashram.centers.international", { returnObjects: true }) as { country: string; cities: string }[]) ?? [];

  return (
    <section className="relative py-20 px-6 overflow-hidden bg-[#f5ece0]">
      <div className="absolute inset-0">
        <img src={`${b}images/centers-bg.png`} alt="" aria-hidden="true" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-[#f5ece0]/90" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="uppercase tracking-[0.25em] text-xs text-[#9d7422] font-medium">{t("ashram.centers.eyebrow")}</span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl font-light text-[#3d3024] mt-2">{t("ashram.centers.heading")}</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#b99e78]/35">
          <div className="md:pr-12 pb-10 md:pb-0">
            <p className="text-sm uppercase tracking-[0.2em] text-[#9d7422] font-medium mb-7">{t("ashram.centers.nepalLabel")}</p>
            <div className="mb-7 pb-7 border-b border-[#b99e78]/35">
              <span className="text-sm uppercase tracking-[0.2em] text-white bg-[#b8892a] px-2.5 py-1 rounded font-medium inline-block mb-3">{t("ashram.centers.headBadge")}</span>
              <p className="font-['Cormorant_Garamond'] text-2xl font-light text-[#3d3024] leading-snug">{t("ashram.centers.headName")}</p>
              <p className="text-base leading-relaxed text-[#6e5840] italic mt-1">{t("ashram.centers.headAka")}</p>
              <p className="text-base leading-relaxed text-[#6e5840] mt-1">{t("ashram.centers.headLocation")}</p>
            </div>
            <div className="space-y-5">
              {nepalOthers.map((c, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-1 h-1 rounded-full bg-[#b8892a] mt-2.5 shrink-0" />
                  <div>
                    <p className="font-['Cormorant_Garamond'] text-2xl font-light text-[#3d3024] leading-snug">{c.city}</p>
                    {c.note && <p className="text-base leading-relaxed text-[#6e5840] mt-0.5">{c.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:pl-12 pt-10 md:pt-0">
            <p className="text-sm uppercase tracking-[0.2em] text-[#9d7422] font-medium mb-7">{t("ashram.centers.internationalLabel")}</p>
            <div className="space-y-5">
              {international.map((c, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-1 h-1 rounded-full bg-[#b8892a] mt-2.5 shrink-0" />
                  <div>
                    <p className="font-['Cormorant_Garamond'] text-2xl font-light text-[#3d3024] leading-snug">{c.country}</p>
                    <p className="text-base leading-relaxed text-[#6e5840] mt-0.5">{c.cities}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}