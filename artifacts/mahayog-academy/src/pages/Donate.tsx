import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Copy, Heart } from "lucide-react";

const b = import.meta.env.BASE_URL;
const bankDetails = {
  accountName: "Jagatguru Shree Ramanandacharya Sewa Pith",
  bankName: "Prabhu Bank",
  branch: "Chatara",
  accountNumber: "2687089398900028",
};

const projects = [
  {
    name: "108 Hanuman Temple",
    sub: "Sacred Construction",
    img: "project-hanuman-temple.png",
    description:
      "Support the construction, carving, and consecration of a temple dedicated to Lord Hanuman at the ashram.",
  },
  {
    name: "Ram Mandir",
    sub: "Temple of Lord Rāma",
    img: "project-ram-mandir.png",
    description:
      "Help build and maintain a dedicated place of worship and pilgrimage for Lord Rāma.",
  },
  {
    name: "Gurukul",
    sub: "Vedic Education",
    img: "project-gurukul.png",
    description:
      "Gifts help provide teachers, learning materials, and food for children studying Sanskrit, dharma, and inner discipline.",
  },
];

type Cause = (typeof projects)[number];

function CauseCard({ cause }: { cause: Cause }) {
  return (
    <article className="group flex flex-col sm:flex-row overflow-hidden rounded-[20px] border border-[#e5d9c7] bg-[#fffdf8] transition-colors hover:border-[#c69b53]">
      <div className="h-40 sm:h-auto sm:w-[34%] shrink-0 overflow-hidden bg-[#e9ddca]">
        <img
          src={`${b}images/${cause.img}`}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col justify-center p-5 sm:p-6">
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.19em] text-[#a5752b]">{cause.sub}</p>
        <h4 className="font-['Cormorant_Garamond'] text-[27px] leading-none font-semibold text-[#332a22]">{cause.name}</h4>
        <p className="mt-3 text-sm leading-relaxed text-[#6c6157]">{cause.description}</p>
      </div>
    </article>
  );
}

function SevaRow({ name, detail, amount }: { name: string; detail?: string; amount?: string }) {
  return (
    <li className="flex flex-col gap-1 border-b border-[#e9ddca] py-3.5 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-5">
      <div>
        <span className="text-sm font-medium leading-relaxed text-[#403328]">{name}</span>
        {detail && <p className="mt-0.5 text-xs leading-relaxed text-[#73675a]">{detail}</p>}
      </div>
      {amount && <span className="shrink-0 text-sm font-medium tabular-nums text-[#835b2c]">NPR {amount}</span>}
    </li>
  );
}

export default function Donate() {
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
              Support the<br /><em className="font-light text-[#f2cf87]">Academy’s mission.</em>
            </h1>
          </div>
        </section>

        <div className="border-b border-[#e8ddcd] bg-[#f5eee3] px-6 py-8 md:px-10 md:py-10 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <p className="max-w-3xl text-base leading-relaxed text-[#62584e] md:text-lg">
              Your offering supports the Academy’s teaching, learning, and community work, alongside daily seva and care at the ashram.
            </p>
          </div>
        </div>

        <section id="causes" aria-labelledby="causes-title" className="scroll-mt-20 px-6 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl md:mb-12">
              <h2 id="causes-title" className="font-['Cormorant_Garamond'] text-[clamp(2.7rem,5vw,4.5rem)] font-light leading-[1.05] tracking-[-0.025em] text-[#30271e]">How to offer your support</h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6c6157]">Daan is an offering made in the spirit of selfless giving. Explore the teaching, daily care, and long-held hopes your support can nurture.</p>
            </div>

            <div className="space-y-3">
              <details className="group overflow-hidden rounded-[22px] border border-[#e4d5c0] bg-[#fffdf8] shadow-[0_8px_30px_rgba(61,46,25,0.035)]">
                <summary data-testid="toggle-academy-work" className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-6 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#a8722d] sm:px-8 sm:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#986c32]">Teaching &amp; connection</span>
                    <span className="mt-1 block font-['Cormorant_Garamond'] text-[30px] font-semibold leading-none text-[#332a22] sm:text-[37px]">Academy work</span>
                    <span className="mt-2 block text-sm leading-relaxed text-[#75695d]">Making the teachings accessible, near and far.</span>
                  </span>
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#dbc8aa] text-[#865b2b] transition-colors group-hover:bg-[#f5eee3]">
                    <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
                  </span>
                </summary>
                <div className="border-t border-[#e8ddcc] px-5 pb-7 pt-6 sm:px-8 sm:pb-8">
                  <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
                    <div className="overflow-hidden rounded-[16px] bg-[#e8ddca]">
                      <img src={`${b}images/project-global-teaching.png`} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover lg:aspect-[4/3]" />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#986c32]">Vedanta · Mahayog · Yoga</p>
                      <h3 className="mt-2 font-['Cormorant_Garamond'] text-3xl font-semibold leading-tight text-[#332a22]">A living tradition of learning</h3>
                      <p className="mt-3 text-sm leading-7 text-[#6c6157]">Support the Academy’s work in person and online, making the teachings accessible to more people.</p>
                      <ul className="mt-5 divide-y divide-[#e8ddcc] border-y border-[#e8ddcc]">
                        <li className="py-3">
                          <h4 className="text-sm font-medium text-[#403328]">Meditation &amp; spiritual teachings</h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#73675a]">Vedanta, Himalayan Siddha Mahayog, yoga, and meditation instruction.</p>
                        </li>
                        <li className="py-3">
                          <h4 className="text-sm font-medium text-[#403328]">Events &amp; retreats</h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#73675a]">Gatherings and programmes that bring the community together to learn and practise.</p>
                        </li>
                        <li className="py-3">
                          <h4 className="text-sm font-medium text-[#403328]">Online programmes &amp; technology</h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#73675a]">The digital tools and infrastructure that help share teachings beyond the ashram.</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </details>

              <details className="group overflow-hidden rounded-[22px] border border-[#e4d5c0] bg-[#fffdf8] shadow-[0_8px_30px_rgba(61,46,25,0.035)]">
                <summary data-testid="toggle-ashram-seva" className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-6 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#a8722d] sm:px-8 sm:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#986c32]">Care in practice</span>
                    <span className="mt-1 block font-['Cormorant_Garamond'] text-[30px] font-semibold leading-none text-[#332a22] sm:text-[37px]">Ashram Seva</span>
                    <span className="mt-2 block text-sm leading-relaxed text-[#75695d]">Daily worship, nourishment, and tending to this sacred place.</span>
                  </span>
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#dbc8aa] text-[#865b2b] transition-colors group-hover:bg-[#f5eee3]">
                    <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
                  </span>
                </summary>
                <div className="border-t border-[#e8ddcc] px-5 pb-7 pt-6 sm:px-8 sm:pb-8">
                  <p className="mb-7 max-w-3xl text-sm leading-7 text-[#6c6157]">From the uninterrupted Ram mantra to meals shared at the ashram, these offerings support the rhythms of devotional life. Amounts below are in Nepali rupees (NPR).</p>
                  <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
                    <div className="space-y-4">
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">Kirtan Seva</h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#73675a]">Since 2010, the Ram mantra has been chanted without interruption, 24 hours a day.</p>
                        <ul className="mt-3"><SevaRow name="24-hour Shree Ram Jay Ram Jay Jay Ram for Hanumanji" amount="51,000" /></ul>
                      </article>
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">Bhandara Seva</h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#73675a]">Pilgrims, seekers, and the local community share prasad at the ashram.</p>
                        <ul className="mt-3">
                          <SevaRow name="Bal Bhog" amount="2,100" />
                          <SevaRow name="Food and dakshina for one day to sadhu santa staying at the ashram" />
                          <SevaRow name="Simple Bhandara" amount="11,000" />
                          <SevaRow name="Special Bhandara" amount="21,000" />
                        </ul>
                      </article>
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">Gau Seva</h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#73675a]">The ashram’s goshala shelters and tends to sacred cows.</p>
                        <ul className="mt-3"><SevaRow name="Hay, grains, and medicines" amount="5,000–11,000 or more" /></ul>
                      </article>
                    </div>
                    <div className="space-y-4">
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">Hanuman Ji Seva</h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#73675a]">Daily pūjā, oil lamps, flowers, and offerings sustain the Hanuman Temple and its atmosphere of devotion.</p>
                        <ul className="mt-3">
                          <SevaRow name="Laddu" amount="2,100" />
                          <SevaRow name="108 Hanuman Chalisa Paath" amount="5,100" />
                          <SevaRow name="Sundakanda Paath" amount="5,100" />
                          <SevaRow name="Tuesday Special Seva (Chola Chaddauney)" amount="2,100" />
                          <SevaRow name="Mala" amount="1,100" />
                          <SevaRow name="Normal Aarati" amount="1,100" />
                          <SevaRow name="Maha Aarati (Tuesday)" amount="2,100" />
                          <SevaRow name="Full Day Seva to Hanuman Ji from early morning to Sayan Bhog" amount="11,000" />
                        </ul>
                      </article>
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">Care for the whole ashram</h3>
                        <ul className="mt-3">
                          <SevaRow name="Full Ashram Seva" detail="All ashram activities for one day" amount="51,000" />
                        </ul>
                      </article>
                      <article className="rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5 sm:p-6">
                        <h3 className="font-['Cormorant_Garamond'] text-[27px] font-semibold leading-none text-[#332a22]">Garden Seva</h3>
                        <ul className="mt-3">
                          <SevaRow name="Garden maintenance, tools, seeds, and plants" amount="5,000 or more" />
                        </ul>
                      </article>
                    </div>
                  </div>
                </div>
              </details>

              <details className="group overflow-hidden rounded-[22px] border border-[#e4d5c0] bg-[#fffdf8] shadow-[0_8px_30px_rgba(61,46,25,0.035)]">
                <summary data-testid="toggle-ongoing-projects" className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-6 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#a8722d] sm:px-8 sm:py-7 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#986c32]">Places of devotion &amp; learning</span>
                    <span className="mt-1 block font-['Cormorant_Garamond'] text-[30px] font-semibold leading-none text-[#332a22] sm:text-[37px]">Ongoing projects</span>
                    <span className="mt-2 block text-sm leading-relaxed text-[#75695d]">The temple and education work taking shape over time.</span>
                  </span>
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#dbc8aa] text-[#865b2b] transition-colors group-hover:bg-[#f5eee3]">
                    <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
                  </span>
                </summary>
                <div className="border-t border-[#e8ddcc] px-5 pb-7 pt-6 sm:px-8 sm:pb-8">
                  <div className="grid gap-4 lg:grid-cols-2">{projects.map((cause) => <CauseCard key={cause.name} cause={cause} />)}</div>
                </div>
              </details>
            </div>
            <p className="mt-7 max-w-3xl border-l-2 border-[#b48a4e] pl-5 text-sm leading-relaxed text-[#6c6157]">
              If you are unsure where to direct your gift, general support is welcome. Bank details are below on this page.
            </p>
          </div>
        </section>

        <section id="bank-transfer" aria-labelledby="bank-transfer-title" className="scroll-mt-20 border-y border-[#e4d5c0] bg-[#f1e8da] px-6 py-16 md:px-10 md:py-20 lg:px-16">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#a2712c]">Make your offering</p>
              <h2 id="bank-transfer-title" className="mt-2 font-['Cormorant_Garamond'] text-4xl font-light leading-tight text-[#30271e] md:text-5xl">Bank transfer details</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#6c6157]">
                Transfer directly to the account below. Use the account holder name exactly as shown when setting up your transfer.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6c6157]">
                Giving from outside Nepal or need extra transfer information?{" "}
                <Link href="/contact" data-testid="link-contact-transfer" className="font-medium text-[#986524] underline underline-offset-4 hover:text-[#754a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">Contact the academy</Link>{" "}
                before sending.
              </p>
            </div>
            <div className="rounded-[24px] border border-[#e5d9c7] bg-[#fffdf8] p-6 shadow-[0_12px_32px_rgba(61,46,25,0.05)] sm:p-8">
              <dl className="grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">Account holder</dt>
                  <dd data-testid="text-bank-account-name" className="mt-2 font-['Cormorant_Garamond'] text-2xl font-semibold leading-tight text-[#332a22] sm:text-3xl">{bankDetails.accountName}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">Bank</dt>
                  <dd data-testid="text-bank-name" className="mt-2 text-base font-medium text-[#332a22]">{bankDetails.bankName}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">Branch</dt>
                  <dd data-testid="text-bank-branch" className="mt-2 text-base font-medium text-[#332a22]">{bankDetails.branch}</dd>
                </div>
                <div className="border-t border-[#e7d9c5] pt-6 sm:col-span-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">Account number</dt>
                  <dd className="mt-2 flex flex-wrap items-center gap-3">
                    <span data-testid="text-bank-account-number" className="select-all break-all font-mono text-xl font-semibold tracking-[0.06em] text-[#332a22] sm:text-2xl">{bankDetails.accountNumber}</span>
                    <button type="button" onClick={copyAccountNumber} data-testid="button-copy-account-number" className="inline-flex items-center gap-2 rounded-full border border-[#c69b53] px-4 py-2 text-sm font-medium text-[#86551f] transition-colors hover:bg-[#f5eee3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">
                      {copyStatus === "copied" ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
                      {copyStatus === "copied" ? "Copied" : "Copy number"}
                    </button>
                  </dd>
                  <p role="status" aria-live="polite" className="mt-2 text-xs text-[#74685d]">
                    {copyStatus === "error" ? "Could not copy automatically. Select the number above to copy it." : copyStatus === "copied" ? "Account number copied to your clipboard." : "You can also select the number to copy it manually."}
                  </p>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section aria-labelledby="closing-title" className="px-6 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="mx-auto grid max-w-7xl gap-8 rounded-[24px] bg-[#342b22] px-7 py-10 text-[#f9f1df] md:grid-cols-[1fr_auto] md:items-center md:px-12 md:py-12">
            <div>
              <Heart aria-hidden="true" strokeWidth={1.5} className="mb-4 h-5 w-5 text-[#d9b874]" />
              <h2 id="closing-title" className="font-['Cormorant_Garamond'] text-3xl font-light leading-tight md:text-4xl">Ready to make an offering?</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#d6c9b8]">
                The bank details are right here on this page. If you want to direct your gift to a particular seva or need help with a transfer, get in touch.
              </p>
              <Link href="/contact" data-testid="link-contact-bottom" className="mt-4 inline-flex items-center gap-1 text-sm text-[#e5c98e] underline underline-offset-4 hover:text-[#fff4d3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c98e]">
                Contact the academy <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
            <a href="#bank-transfer" data-testid="link-bank-details-bottom" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#a8722d] px-6 py-3 text-sm font-medium text-[#fffaf0] transition-colors hover:bg-[#86551f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c98e]">
              View transfer details <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}