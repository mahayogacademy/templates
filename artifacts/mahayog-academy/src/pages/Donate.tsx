import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { useState } from "react";
import { ArrowRight, Check, Copy, Heart } from "lucide-react";

const b = import.meta.env.BASE_URL;
const bankDetails = {
  accountName: "Jagatguru Shree Ramanandacharya Sewa Pith",
  bankName: "Prabhu Bank",
  branch: "Chatara",
  accountNumber: "2687089398900028",
};

const dailySeva = [
  {
    name: "Gau Seva",
    sub: "Care of Sacred Cows",
    img: "seva-gau-seva.png",
    description:
      "The ashram's goshala shelters and tends to sacred cows. Gifts help provide fodder, medicine, and daily care.",
  },
  {
    name: "Hanuman Pūjā",
    sub: "Temple Worship",
    img: "seva-hanuman-puja.png",
    description:
      "Daily pūjā, oil lamps, flowers, and offerings sustain the Hanuman Temple and its atmosphere of devotion.",
  },
  {
    name: "Akhanda Kīrtan",
    sub: "Continuous Chanting",
    img: "seva-akhanda-kirtan.png",
    description:
      "Since 2010, the Ram mantra has been chanted without interruption, 24 hours a day. Support helps sustain this ongoing seva.",
  },
  {
    name: "Brahmand Bhojan",
    sub: "Food Offerings",
    img: "seva-brahmand-bhojan.png",
    description:
      "Pilgrims, seekers, and the local community share prasad at the ashram. Offerings help provide food for this service.",
  },
];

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
  {
    name: "Global Spiritual Teaching",
    sub: "Vedanta · Mahayog · Yoga",
    img: "project-global-teaching.png",
    description:
      "Support retreats, online programmes, and teachings in Vedanta, Himalayan Siddha Mahayog, yoga, and meditation.",
  },
];

type Cause = (typeof dailySeva)[number];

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
        <section aria-labelledby="donate-title" className="relative overflow-hidden border-b border-[#e8ddcd] bg-[#f5eee3]">
          <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full border border-[#dbc8aa]/45" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-10 pt-14 md:grid-cols-[1.06fr_0.94fr] md:gap-16 md:px-10 md:pb-16 md:pt-20 lg:px-16">
            <div className="relative z-10 max-w-[650px]">
              <div className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#a2712c]">
                <span className="h-px w-8 bg-[#bd9251]" /> Daan · Selfless giving
              </div>
              <h1 id="donate-title" className="font-['Cormorant_Garamond'] text-[clamp(3.6rem,7vw,7rem)] font-light leading-[0.87] tracking-[-0.045em] text-[#30271e]">
                Give to the<br /><em className="font-light text-[#a8722d]">life of the ashram.</em>
              </h1>
              <p className="mt-7 max-w-lg text-base leading-[1.85] text-[#62584e] md:text-lg">
                Your offering can support everyday seva, food for visitors, care for the goshala, and spaces for learning and worship.
              </p>
              <a href="#bank-transfer" data-testid="link-bank-details-hero" className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#a8722d] px-7 py-4 text-sm font-medium text-[#fffaf0] shadow-[0_8px_24px_rgba(108,70,25,0.16)] transition-colors hover:bg-[#86551f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a8722d] sm:text-base">
                See bank transfer details <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </a>
              <a href="#causes" data-testid="link-causes-hero" className="mt-5 flex w-fit items-center gap-2 text-sm font-medium text-[#86551f] underline underline-offset-4 hover:text-[#5f3c17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a8722d]">
                Explore ways to give <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <p className="mt-5 text-xs leading-relaxed text-[#827568]">
                Bank transfer details are below. This page does not process payments online.
              </p>
            </div>
            <div className="relative hidden md:block">
              <div className="absolute -left-5 -top-5 h-full w-full rounded-t-[180px] rounded-b-[8px] border border-[#bf9b64]/65" />
              <div className="relative h-[500px] overflow-hidden rounded-t-[180px] rounded-b-[8px] lg:h-[560px]">
                <img src={`${b}images/donate-hero.png`} alt="A diya lamp offered in devotion" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#271a0c]/65 via-transparent to-transparent" />
                <p className="absolute bottom-8 left-8 right-8 font-['Cormorant_Garamond'] text-2xl italic text-[#fff8e9]">
                  A simple act of care, offered freely.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="how-title" className="px-6 py-14 md:px-10 md:py-20 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#a2712c]">A clear next step</p>
                <h2 id="how-title" className="mt-2 font-['Cormorant_Garamond'] text-4xl font-light leading-tight text-[#30271e] md:text-5xl">
                  How to offer your support
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#74685d]">You can choose a particular seva or simply support the ashram’s wider work.</p>
            </div>
            <ol className="grid gap-0 overflow-hidden rounded-[24px] border border-[#e7d9c5] bg-[#fffdf8] md:grid-cols-3">
              <li className="border-b border-[#e7d9c5] p-6 md:border-b-0 md:border-r md:p-8">
                <span className="font-['Cormorant_Garamond'] text-3xl text-[#b48a4e]">01</span>
                <h3 className="mt-3 font-['Cormorant_Garamond'] text-2xl font-semibold text-[#332a22]">Choose what speaks to you</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6c6157]">Explore the daily seva and ongoing projects below, or make a general offering.</p>
              </li>
              <li className="border-b border-[#e7d9c5] p-6 md:border-b-0 md:border-r md:p-8">
                <span className="font-['Cormorant_Garamond'] text-3xl text-[#b48a4e]">02</span>
                <h3 className="mt-3 font-['Cormorant_Garamond'] text-2xl font-semibold text-[#332a22]">Use the details on this page</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6c6157]">
                  Send your offering using the{" "}
                  <a href="#bank-transfer" data-testid="link-bank-details-steps" className="font-medium text-[#986524] underline underline-offset-4 hover:text-[#754a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">bank transfer details below</a>.
                </p>
              </li>
              <li className="p-6 md:p-8">
                <span className="font-['Cormorant_Garamond'] text-3xl text-[#b48a4e]">03</span>
                <h3 className="mt-3 font-['Cormorant_Garamond'] text-2xl font-semibold text-[#332a22]">Need a hand?</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6c6157]">
                  If you have a question about your offering or need help with the details,{" "}
                  <Link href="/contact" data-testid="link-contact-steps" className="font-medium text-[#986524] underline underline-offset-4 hover:text-[#754a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">contact us</Link>.
                </p>
              </li>
            </ol>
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

        <section id="causes" aria-labelledby="causes-title" className="scroll-mt-20 bg-[#faf7f0] px-6 py-16 md:px-10 md:py-20 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#a2712c]">Ways to give</p>
              <h2 id="causes-title" className="mt-2 font-['Cormorant_Garamond'] text-4xl font-light leading-tight text-[#30271e] md:text-5xl">Find a cause close to your heart.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#6c6157]">Daan is an offering made in the spirit of selfless giving. These are some of the ways support can serve the ashram community.</p>
            </div>
            <div className="mb-12">
              <div className="mb-5 flex items-center gap-4">
                <h3 className="shrink-0 text-xs font-semibold uppercase tracking-[0.22em] text-[#8e6330]">Everyday seva</h3>
                <span className="h-px w-full bg-[#d9c9b0]" />
              </div>
              <div className="grid gap-4 lg:grid-cols-2">{dailySeva.map((cause) => <CauseCard key={cause.name} cause={cause} />)}</div>
            </div>
            <div>
              <div className="mb-5 flex items-center gap-4">
                <h3 className="shrink-0 text-xs font-semibold uppercase tracking-[0.22em] text-[#8e6330]">Ongoing projects</h3>
                <span className="h-px w-full bg-[#d9c9b0]" />
              </div>
              <div className="grid gap-4 lg:grid-cols-2">{projects.map((cause) => <CauseCard key={cause.name} cause={cause} />)}</div>
            </div>
            <p className="mt-8 border-l-2 border-[#b48a4e] pl-5 text-sm leading-relaxed text-[#6c6157]">
              Other ways to help include a full day of ashram service and tending the gardens. If you are unsure where to direct your gift, general ashram support is welcome.
            </p>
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