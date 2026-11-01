import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, Check, Copy, Phone } from "lucide-react";
import { regionalDonationAccounts } from "@/data/donationAccounts";

const base = "supportUI.donate.localOptions";

function CopyValue({ value, id }: { value: string; id: string }) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error("unsupported");
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }
  return (
    <span className="mt-1.5 flex flex-wrap items-center gap-2">
      <span data-testid={`text-value-${id}`} className="min-w-0 select-all break-all font-mono text-[15px] font-semibold text-[#332a22]">{value}</span>
      <button type="button" onClick={copy} data-testid={`button-copy-${id}`} aria-label={`${t(`${base}.copyLabel`)}: ${value}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d6b98a] px-3 py-1 text-xs font-medium text-[#86551f] transition-colors hover:bg-[#f5eee3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">
        {status === "copied" ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
        {status === "copied" ? t(`${base}.copiedLabel`) : t(`${base}.copyLabel`)}
      </button>
      <span role="status" aria-live="polite" className="basis-full text-xs text-[#9a3d22] empty:hidden">{status === "error" ? t(`${base}.copyError`) : ""}</span>
    </span>
  );
}

export default function LocalDonationOptions({ id, onClose }: { id: string; onClose: () => void }) {
  const { t } = useTranslation();
  const intlMailto = `mailto:info@siddhamahayog.org?subject=${encodeURIComponent(t(`${base}.enquirySubject`))}&body=${encodeURIComponent(t(`${base}.enquiryBody`).replace(/\r?\n/g, "\r\n"))}`;
  const [active, setActive] = useState(regionalDonationAccounts[0]?.key);
  const region = regionalDonationAccounts.find((r) => r.key === active) ?? regionalDonationAccounts[0];

  function onKey(e: React.KeyboardEvent, idx: number) {
    const n = regionalDonationAccounts.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % n;
    else if (e.key === "ArrowLeft") next = (idx - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    const k = regionalDonationAccounts[next].key;
    setActive(k);
    document.getElementById(`local-tab-${k}`)?.focus();
  }

  return (
    <section id={id} aria-labelledby="local-options-title" tabIndex={-1} data-testid="panel-local-donation-options" className="mx-auto mt-4 max-w-7xl scroll-mt-24 rounded-[22px] border border-[#e4d5c0] bg-[#fffdf8] p-5 shadow-[0_12px_32px_rgba(61,46,25,0.05)] focus:outline-none sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          <h3 id="local-options-title" className="font-['Cormorant_Garamond'] text-[30px] font-semibold leading-tight text-[#332a22]">{t(`${base}.title`)}</h3>
          <p className="mt-2 text-sm leading-7 text-[#5f5246]">{t(`${base}.intro`)}</p>
        </div>
        <button type="button" onClick={onClose} data-testid="button-close-local-options" className="rounded-full border border-[#d6b98a] px-4 py-2 text-sm font-medium text-[#86551f] hover:bg-[#f5eee3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">{t(`${base}.closeLabel`)}</button>
      </div>

      <p id="local-choose-label" className="mt-6 text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">{t(`${base}.chooseCountry`)}</p>
      <div role="tablist" aria-labelledby="local-choose-label" className="mt-3 flex flex-wrap gap-2">
        {regionalDonationAccounts.map((r, i) => {
          const sel = r.key === region.key;
          return (
            <button key={r.key} id={`local-tab-${r.key}`} role="tab" type="button" aria-selected={sel} aria-controls={`local-panel-${r.key}`} tabIndex={sel ? 0 : -1} onClick={() => setActive(r.key)} onKeyDown={(e) => onKey(e, i)} data-testid={`tab-country-${r.key}`}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d] ${sel ? "border-[#7a4f22] bg-[#7a4f22] text-[#fffaf1]" : "border-[#d6b98a] bg-transparent text-[#86551f] hover:bg-[#f5eee3]"}`}>
              {t(`${base}.countries.${r.key}`)}
            </button>
          );
        })}
      </div>

      {region && (
        <div id={`local-panel-${region.key}`} role="tabpanel" aria-labelledby={`local-tab-${region.key}`} data-testid={`panel-country-${region.key}`} className="mt-6">
          <div className="grid gap-4 lg:grid-cols-2">
            {region.methods.map((m) => (
              <article key={`${region.key}-${m.key}`} data-testid={`card-method-${region.key}-${m.key}`} className="min-w-0 rounded-[16px] border border-[#e9ddca] bg-[#faf7f0] p-5">
                <h4 className="font-['Cormorant_Garamond'] text-[25px] font-semibold leading-none text-[#332a22]">{t(`${base}.methods.${m.key}`)}</h4>
                <dl className="mt-4 space-y-4">
                  {m.kind === "email" && m.email && (
                    <div className="min-w-0"><dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">{t(`${base}.methods.${m.key}`)}</dt><dd><CopyValue value={m.email} id={`${region.key}-${m.key}-email`} /></dd></div>
                  )}
                  {m.fields?.map((f, fi) => (
                    <div key={f.label} className="min-w-0"><dt className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">{t(`${base}.fields.${f.label}`, { defaultValue: f.label })}</dt><dd><CopyValue value={f.value} id={`${region.key}-${m.key}-${fi}`} /></dd></div>
                  ))}
                </dl>
                {m.noteKey && <p className="mt-4 border-l-2 border-[#b48a4e] pl-3 text-xs leading-relaxed text-[#5f5246]">{t(`${base}.${m.noteKey}`)}</p>}
              </article>
            ))}
          </div>
          {region.key === "ukEurope" && <p data-testid="text-uk-note" className="mt-4 border-l-2 border-[#b48a4e] pl-4 text-sm leading-relaxed text-[#5f5246]">{t(`${base}.ukNote`)}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#5f5246]">
            <span className="text-[11px] font-semibold uppercase tracking-[0.17em] text-[#8e6330]">{t(`${base}.fields.contactPhone`)}</span>
            <a href={region.contact.href} data-testid={`link-phone-${region.key}`} className="inline-flex items-center gap-1.5 font-medium text-[#7a4f22] underline underline-offset-4 hover:text-[#633f19]"><Phone aria-hidden="true" className="h-4 w-4" />{region.contact.display}</a>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 border-t border-[#e8ddcc] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <h4 className="text-sm font-semibold text-[#403328]">{t(`${base}.otherCountriesTitle`)}</h4>
          <p className="mt-1 text-sm leading-relaxed text-[#6c6157]">{t(`${base}.otherCountriesDescription`)}</p>
        </div>
        <a href={intlMailto} data-testid="link-email-other-countries" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#c69b53] px-5 py-2.5 text-sm font-medium text-[#86551f] hover:bg-[#f5eee3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8722d]">{t(`${base}.contactCta`)}<ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
      </div>
    </section>
  );
}
