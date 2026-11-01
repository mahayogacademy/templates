import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, Check, ChevronDown, Copy, Globe } from "lucide-react";

const b = import.meta.env.BASE_URL;
const bankDetails = {
  accountName: "Jagatguru Shree Ramanandacharya Sewa Pith",
  bankName: "Prabhu Bank",
  branch: "Chatara",
  accountNumber: "2687089398900028",
};

const intlMailto = "mailto:info@siddhamahayog.org?subject=International%20donation%20enquiry";
const guruMailto = "mailto:info@siddhamahayog.org?subject=Guru%20Seva%20offering";

const projects = [
  { key: "hanumanTemples", img: "hanuman-temple-portrait.png", imagePosition: "50% 30%" },
  { key: "ramMandir", img: "ram-mandir-1.jpg", imagePosition: "center" },
  { key: "gurukul", img: "pillar-residential-boys.jpg", imagePosition: "center" },
];

type Cause = (typeof projects)[number];

function CauseCard({ cause }: { cause: Cause }) {
  const { t } = useTranslation();
  return (
    <article className="group flex flex-col sm:flex-row overflow-hidden rounded-[20px] border border-[#e5d9c7] bg-[#fffdf8] transition-colors hover:border-[#c69b53]">
      <div className="h-40 sm:h-auto sm:w-[34%] shrink-0 overflow-hidden bg-[#e9ddca]">
        <img src={`${b}images/${cause.img}`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" style={{ objectPosition: cause.imagePosition }} />
      </div>
      <div className="flex flex-col justify-center p-5 sm:p-6">
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.19em] text-[#a5752b]">{t(`supportUI.donate.projects.${cause.key}.sub`)}</p>
        <h4 className="font-['Cormorant_Garamond'] text-[27px] leading-none font-semibold text-[#332a22]">{t(`supportUI.donate.projects.${cause.key}.name`)}</h4>
        <p className="mt-3 text-sm leading-relaxed text-[#6c6157]">{t(`supportUI.donate.projects.${cause.key}.description`)}</p>
      </div>
    </article>
  );
}

function SevaRow({ item, amount, orMore = false }: { item: string; amount?: string; orMore?: boolean }) {
  const { t } = useTranslation();
  return (
    <li className="flex flex-col gap-1 border-b border-[#e9ddca] py-3.5 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-5">
      <span className="text-sm font-medium leading-relaxed text-[#403328]">{t(`supportUI.donate.seva.items.${item}`)}</span>
      {amount && <span className="shrink-0 text-sm font-medium tabular-nums text-[#835b2c]">NPR {amount}{orMore && ` ${t("supportUI.donate.seva.orMore")}`}</span>}
    </li>
  );
}

export default function Donate() {
  const { t } = useTranslation();
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyAccountNumber() {
    try {
      await navigator.clipboard.writeText(bankDetails.accountNumber);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <div className="min-h-[100dvh] bg-[#faf7f0] text-[#3d3830]">
      <Nav />
      <main>
        <section aria-labelledby="donate-title" className="relative flex min-h-[420px] items-end overflow-hidden bg-[#28170d] px-6 pb-10 pt-20 md:min-h-[500px] md:px-10 md:pb-14 lg:px-16">
          <img src={`${b}images/donate-hero.png`} alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#160b05]/85 via-[#160b05]/20 to-transparent" />
          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <h1 id="donate-title" className="max-w-3xl font-['Cormorant_Garamond'] text-[clamp(3.3rem,7vw,6.5rem)] font-light leading-[0.95] tracking-[-0.035em] text-white">
              {t("supportUI.donate.hero.title")}<br /><em className="font-light text-[#f2cf87]">{t("supportUI.donate.hero.emphasis")}</em>
            </h1>
          </div>
        </section>

        <div className="border-b border-[#e8ddcd] bg-[#f5eee3] px-6 py-8 md:px-10 md:py-10 lg:px-16">
          <div className="mx-auto max-w-7xl"><p className="max-w-3xl text-base leading-relaxed text-[#62584e] md:text-lg">{t("supportUI.donate.intro")}</p></div>
        </div>

        <div className="px-6 pt-10 md:px-10 md:pt-14 lg:px-16">
          <aside aria-labelledby="international-title" data-testid="panel-international-giving" className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[22px] border border-[#c69b53] bg-[#fbf3e4] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-4">
              <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#7a4f22] text-[#fbe7c3]"><Globe className="h-5 w-5" /></span>
              <div className="max-w-3xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#986c32]">{t("supportUI.donate.international.kicker")}</p>
                <h2 id="international-title" className="mt-1 font-['Cormorant_Garamond'] text-[30px] font-semibold leading-tight text-[#332a22] sm:text-[34px]">{t("supportUI.donate.international.title")}</h2>
                <p className="mt-2 text-sm leading-7 text-[#5f5246] sm:text-base">{t("supportUI.donate.international.description")}</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <a href={intlMailto} data-testid="link-email-international" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7a4f22] px-5 py-3 text-sm font-medium text-[#fffaf1] transition-colors hover:bg-[#633f19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">{t("supportUI.donate.international.contactCta")}<ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
              <a href="#bank-transfer" data-testid="link-bank-transfer-anchor" className="inline-flex items-center justify-center rounded-full border border-[#c69b53] px-5 py-3 text-sm font-medium text-[#86551f] transition-colors hover:bg-[#f5eee3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">{t("supportUI.donate.international.bankCta")}</a>
              <Link href="/contact" data-testid="link-contact-page-international" className="inline-flex items-center justify-center px-2 py-3 text-sm font-medium text-[#986524] underline underline-offset-4 hover:text-[#754a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">{t("supportUI.donate.international.contactPageCta")}</Link>
            </div>
          </aside>
        </div>

        <section id="causes" aria-labelledby="causes-title" className="scroll-mt-20 px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl md:mb-12">
              <h2 id="causes-title" className="font-['Cormorant_Garamond'] text-[clamp(2.7rem,5vw,4.5rem)] font-light leading-[1.05] tracking-[-0.025em] text-[#30271e]">{t("supportUI.donate.causes.title")}</h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6c6157]">{t("supportUI.donate.causes.intro")}</p>
            </div>

            <div className="space-y-3">
              <details className="group overflow-hidden rounded-[22px] border border-[#e4d5c0] bg-[#fffdf8] shadow-[0_8px_30px_rgba(61,46,25,0.035)]">
                <summary data-testid="toggle-academy-work" className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-6 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#a8722d] sm:px-8 sm:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-center gap-4 sm:gap-6"><img src={`${b}images/mahayog-group-meditation.jpg`} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-[14px] object-cover sm:h-24 sm:w-32" style={{ objectPosition: "center" }} /><span className="min-w-0"><span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#986c32]">{t("supportUI.donate.academyWork.kicker")}</span><span className="mt-1 block font-['Cormorant_Garamond'] text-[30px] font-semibold leading-none text-[#332a22] sm:text-[37px]">{t("supportUI.donate.academyWork.title")}</span><span className="mt-2 block text-sm leading-relaxed text-[#75695d]">{t("supportUI.donate.academyWork.subtitle")}</span></span></span>
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#dbc8aa] text-[#865b2b] transition-colors group-hover:bg-[#f5eee3]"><ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" /></span>
                </summary>
                <div className="border-t border-[#e8ddcc] px-5 pb-7 pt-6 sm:px-8 sm:pb-8">
                  <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
                    <div className="overflow-hidden rounded-[16px] bg-[#e8ddca]"><img src={`${b}images/mahayog-group-meditation.jpg`} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover lg:aspect-[4/3]" /></div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#986c32]">{t("supportUI.donate.academyWork.traditions")}</p>
                      <h3 className="mt-2 font-['Cormorant_Garamond'] text-3xl font-semibold leading-tight text-[#332a22]">{t("supportUI.donate.academyWork.heading")}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#6c6157]">{t("supportUI.donate.academyWork.description")}</p>
                      <ul className="mt-5 divide-y divide-[#e8ddcc] border-y border-[#e8ddcc]">
                        {(["meditation", "events", "online"] as const).map((key) => <li key={key} className="py-3"><h4 className="text-sm font-medium text-[#403328]">{t(`supportUI.donate.academyWork.items.${key}.title`)}</h4><p className="mt-1 text-xs leading-relaxed text-[#73675a]">{t(`supportUI.donate.academyWork.items.${key}.description`)}</p></li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </details>

              <details className="group overflow-hidden rounded-[22px] border border-[#e4d5c0] bg-[#fffdf8] shadow-[0_8px_30px_rgba(61,46,25,0.035)]">
                <summary data-testid="toggle-ashram-seva" className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-6 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#a8722d] sm:px-8 sm:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-center gap-4 sm:gap-6"><img src={`${b}images/ashram-life-seva-volunteers.jpg`} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-[14px] object-cover sm:h-24 sm:w-32" style={{ objectPosition: "center" }} /><span className="min-w-0"><span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#986c32]">{t("supportUI.donate.seva.kicker")}</span><span className="mt-1 block font-['Cormorant_Garamond'] text-[30px] font-semibold leading-none text-[#332a22] sm:text-[37px]">{t("supportUI.donate.seva.title")}</span><span className="mt-2 block text-sm leading-relaxed text-[#75695d]">{t("supportUI.donate.seva.subtitle")}</span></span></span>
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#dbc8aa] text-[#865b2b] transition-colors group-hover:bg-[#f5eee3]"><ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" /></span>
                </summary>
                <div className="border-t border-[#e8ddcc] px-5 pb-7 pt-6 sm:px-8 sm:pb-8">
                  <p className="mb-7 max-w-3xl text-sm leading-7 text-[#6c6157]">{t("supportUI.donate.seva.intro")}</p>
                  <article className="rounded-[16px] border border-[#d9bd90] bg-[#f1e8da] p-5 sm:p-6">
                    <h3 className="font-['Cormorant_Garamond'] text-[30px] font-semibold leading-none text-[#332a22]">{t("supportUI.donate.seva.fullAshram.title")}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6c6157]">{t("supportUI.donate.seva.fullAshram.description")}</p>
                    <ul className="mt-3 border-t border-[#d9bd90]"><SevaRow item="fullAshram" amount="51,000" /></ul>
                  </article>
                  <div className="mt-4 grid gap-4 lg:grid-cols-2 lg:items-start">
                    <div className="space-y-4">
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">{t("supportUI.donate.seva.kirtan.title")}</h3><p className="mt-2 text-xs leading-relaxed text-[#73675a]">{t("supportUI.donate.seva.kirtan.description")}</p>
                        <ul className="mt-3"><SevaRow item="ramMantra" amount="51,000" /></ul>
                      </article>
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">{t("supportUI.donate.seva.bhandara.title")}</h3><p className="mt-2 text-xs leading-relaxed text-[#73675a]">{t("supportUI.donate.seva.bhandara.description")}</p>
                        <ul className="mt-3"><SevaRow item="balBhog" amount="2,100" /><SevaRow item="foodDakshina" /><SevaRow item="simpleBhandara" amount="11,000" /><SevaRow item="specialBhandara" amount="21,000" /></ul>
                      </article>
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">{t("supportUI.donate.seva.gau.title")}</h3><p className="mt-2 text-xs leading-relaxed text-[#73675a]">{t("supportUI.donate.seva.gau.description")}</p>
                         <ul className="mt-3"><SevaRow item="gauSupplies" amount="5,000–11,000" orMore /></ul>
                      </article>
                    </div>
                    <div className="space-y-4">
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">{t("supportUI.donate.seva.hanuman.title")}</h3><p className="mt-2 text-xs leading-relaxed text-[#73675a]">{t("supportUI.donate.seva.hanuman.description")}</p>
                        <ul className="mt-3"><SevaRow item="laddu" amount="2,100" /><SevaRow item="hanumanChalisa" amount="5,100" /><SevaRow item="sundakanda" amount="5,100" /><SevaRow item="tuesdaySpecial" amount="2,100" /><SevaRow item="mala" amount="1,100" /><SevaRow item="normalAarati" amount="1,100" /><SevaRow item="mahaAarati" amount="2,100" /><SevaRow item="fullDayHanuman" amount="11,000" /></ul>
                      </article>
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">{t("supportUI.donate.seva.garden.title")}</h3>
                         <ul className="mt-3"><SevaRow item="gardenSupplies" amount="5,000" orMore /></ul>
                      </article>
                    </div>
                  </div>
                </div>
              </details>

              <details className="group overflow-hidden rounded-[22px] border border-[#e4d5c0] bg-[#fffdf8] shadow-[0_8px_30px_rgba(61,46,25,0.035)]">
                <summary data-testid="toggle-ongoing-projects" className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-6 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#a8722d] sm:px-8 sm:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-center gap-4 sm:gap-6"><img src={`${b}images/ram-mandir-1.jpg`} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-[14px] object-cover sm:h-24 sm:w-32" style={{ objectPosition: "center" }} /><span className="min-w-0"><span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#986c32]">{t("supportUI.donate.ongoing.kicker")}</span><span className="mt-1 block font-['Cormorant_Garamond'] text-[30px] font-semibold leading-none text-[#332a22] sm:text-[37px]">{t("supportUI.donate.ongoing.title")}</span><span className="mt-2 block text-sm leading-relaxed text-[#75695d]">{t("supportUI.donate.ongoing.subtitle")}</span></span></span>
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#dbc8aa] text-[#865b2b] transition-colors group-hover:bg-[#f5eee3]"><ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" /></span>
                </summary>
                <div className="border-t border-[#e8ddcc] px-5 pb-7 pt-6 sm:px-8 sm:pb-8"><div className="grid gap-4 lg:grid-cols-2">{projects.map((cause) => <CauseCard key={cause.key} cause={cause} />)}</div></div>
              </details>

              <details className="group overflow-hidden rounded-[22px] border border-[#e4d5c0] bg-[#fffdf8] shadow-[0_8px_30px_rgba(61,46,25,0.035)]">
                <summary data-testid="toggle-guru-seva" className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-6 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#a8722d] sm:px-8 sm:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-center gap-4 sm:gap-6"><img src={`${b}images/ashram-gurudev-seated.jpg`} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-[14px] object-cover sm:h-24 sm:w-32" style={{ objectPosition: "50% 25%" }} /><span className="min-w-0"><span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#986c32]">{t("supportUI.donate.guruSeva.kicker")}</span><span className="mt-1 block font-['Cormorant_Garamond'] text-[30px] font-semibold leading-none text-[#332a22] sm:text-[37px]">{t("supportUI.donate.guruSeva.title")}</span><span className="mt-2 block text-sm leading-relaxed text-[#75695d]">{t("supportUI.donate.guruSeva.subtitle")}</span></span></span>
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#dbc8aa] text-[#865b2b] transition-colors group-hover:bg-[#f5eee3]"><ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" /></span>
                </summary>
                <div className="border-t border-[#e8ddcc] px-5 pb-7 pt-6 sm:px-8 sm:pb-8">
                  <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
                    <div className="overflow-hidden rounded-[16px] bg-[#e8ddca]"><img src={`${b}images/gurudev-darshan-smile.jpg`} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover lg:aspect-[4/3]" /></div>
                    <div>
                      <h3 className="font-['Cormorant_Garamond'] text-3xl font-semibold leading-tight text-[#332a22]">{t("supportUI.donate.guruSeva.heading")}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#6c6157]">{t("supportUI.donate.guruSeva.description")}</p>
                      <p className="mt-5 border-l-2 border-[#b48a4e] pl-4 text-sm leading-relaxed text-[#5f5246]">{t("supportUI.donate.guruSeva.note")}</p>
                      <a href={guruMailto} data-testid="link-email-guru-seva" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#7a4f22] px-5 py-2.5 text-sm font-medium text-[#fffaf1] transition-colors hover:bg-[#633f19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">{t("supportUI.donate.guruSeva.contactCta")}<ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
                    </div>
                  </div>
                </div>
              </details>
            </div>
            <p className="mt-7 max-w-3xl border-l-2 border-[#b48a4e] pl-5 text-sm leading-relaxed text-[#6c6157]">{t("supportUI.donate.generalSupport")}</p>
          </div>
        </section>

        <section id="bank-transfer" aria-labelledby="bank-transfer-title" className="scroll-mt-20 border-y border-[#e4d5c0] bg-[#f1e8da] px-6 py-16 md:px-10 md:py-20 lg:px-16">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#a2712c]">{t("supportUI.donate.bank.kicker")}</p>
              <h2 id="bank-transfer-title" className="mt-2 font-['Cormorant_Garamond'] text-4xl font-light leading-tight text-[#30271e] md:text-5xl">{t("supportUI.donate.bank.title")}</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#6c6157]">{t("supportUI.donate.bank.instructions")}</p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#6c6157]">{t("supportUI.donate.bank.contactPrefix")}{" "}<Link href="/contact" data-testid="link-contact-transfer" className="font-medium text-[#986524] underline underline-offset-4 hover:text-[#754a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">{t("supportUI.donate.bank.contactLink")}</Link>{" "}{t("supportUI.donate.bank.contactSuffix")}</p>
              <div data-testid="panel-international-steps" className="mt-8 max-w-md rounded-[18px] border border-[#d9bd90] bg-[#fffaf0] p-5 sm:p-6">
                <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8e6330]"><Globe aria-hidden="true" className="h-4 w-4" />{t("supportUI.donate.international.stepsTitle")}</p>
                <ol className="mt-4 space-y-4">
                  {([1, 2, 3] as const).map((n) => <li key={n} className="flex gap-3"><span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#7a4f22] text-xs font-semibold text-[#fffaf1]">{n}</span><div><p className="text-sm font-medium text-[#403328]">{t(`supportUI.donate.international.step${n}Title`)}</p><p className="mt-0.5 text-xs leading-relaxed text-[#6c6157]">{t(`supportUI.donate.international.step${n}Description`)}</p></div></li>)}
                </ol>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2"><a href={intlMailto} data-testid="link-email-international-steps" className="inline-flex items-center gap-2 rounded-full bg-[#7a4f22] px-4 py-2 text-sm font-medium text-[#fffaf1] transition-colors hover:bg-[#633f19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">{t("supportUI.donate.international.contactCta")}<ArrowRight aria-hidden="true" className="h-4 w-4" /></a><Link href="/contact" data-testid="link-contact-page-international-steps" className="text-sm font-medium text-[#986524] underline underline-offset-4 hover:text-[#754a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">{t("supportUI.donate.international.contactPageCta")}</Link></div>
              </div>
            </div>
            <div className="rounded-[24px] border border-[#e5d9c7] bg-[#fffdf8] p-6 shadow-[0_12px_32px_rgba(61,46,25,0.05)] sm:p-8">
              <dl className="grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2"><dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">{t("supportUI.donate.bank.accountHolder")}</dt><dd data-testid="text-bank-account-name" className="mt-2 font-['Cormorant_Garamond'] text-2xl font-semibold leading-tight text-[#332a22] sm:text-3xl">{bankDetails.accountName}</dd></div>
                <div><dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">{t("supportUI.donate.bank.bank")}</dt><dd data-testid="text-bank-name" className="mt-2 text-base font-medium text-[#332a22]">{bankDetails.bankName}</dd></div>
                <div><dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">{t("supportUI.donate.bank.branch")}</dt><dd data-testid="text-bank-branch" className="mt-2 text-base font-medium text-[#332a22]">{bankDetails.branch}</dd></div>
                <div className="border-t border-[#e7d9c5] pt-6 sm:col-span-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">{t("supportUI.donate.bank.accountNumber")}</dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-3">
                    <span data-testid="text-bank-account-number" className="select-all break-all font-mono text-xl font-semibold tracking-[0.06em] text-[#332a22] sm:text-2xl">{bankDetails.accountNumber}</span>
                    <button type="button" onClick={copyAccountNumber} data-testid="button-copy-account-number" aria-label={t("supportUI.donate.bank.copyButton")} className="inline-flex items-center gap-2 rounded-full border border-[#c69b53] px-4 py-2 text-sm font-medium text-[#86551f] transition-colors hover:bg-[#f5eee3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">
                      {copyStatus === "copied" ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
                      {copyStatus === "copied" ? t("supportUI.donate.bank.copied") : t("supportUI.donate.bank.copyButton")}
                    </button>
                  </dd>
                  <p role="status" aria-live="polite" className="mt-2 text-xs text-[#74685d]">
                    {copyStatus === "error" ? t("supportUI.donate.bank.copyError") : copyStatus === "copied" ? t("supportUI.donate.bank.copySuccess") : t("supportUI.donate.bank.copyHelp")}
                  </p>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}