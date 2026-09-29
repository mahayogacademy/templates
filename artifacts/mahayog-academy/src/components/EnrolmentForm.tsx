import { useState, useRef, useEffect } from "react";
import { useUser } from "@clerk/react";
import { Eye, EyeOff } from "lucide-react";
import { useTranslation } from "react-i18next";
import hindiCountryNames from "@/data/countryNames.hi.json";
import nepaliCountryNames from "@/data/countryNames.ne.json";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

type Program = "vedanta" | "meditation";

function CountryCombobox({ value, onChange, selectClass, inputClass }: {
  value: string; onChange: (v: string) => void; selectClass: string; inputClass: string;
}) {
  const { t, i18n } = useTranslation();
  const language = (i18n.resolvedLanguage ?? i18n.language).split("-")[0];
  const countryNames: Record<string, string> | null =
    language === "hi" ? hindiCountryNames : language === "ne" ? nepaliCountryNames : null;
  const countries = COUNTRIES.map(country => {
    const label = countryNames?.[country];
    if (countryNames && !label) throw new Error(`No ${language} name for country: ${country}`);
    return { value: country, label: label ?? country };
  });
  const selectedLabel = countries.find(country => country.value === value)?.label ?? "";
  const [query, setQuery] = useState(selectedLabel);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = query.trim()
    ? countries.filter(country =>
        country.label.toLocaleLowerCase(language).startsWith(query.toLocaleLowerCase(language)) ||
        country.value.toLowerCase().startsWith(query.toLowerCase()),
      ).slice(0, 8)
    : countries;

  useEffect(() => {
    if (value) setQuery(selectedLabel);
  }, [value, selectedLabel]);

  useEffect(() => {
    if (open) document.getElementById(`country-option-${activeIndex}`)?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function select(country: { value: string; label: string }) {
    onChange(country.value);
    setQuery(country.label);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <input
        className={inputClass}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open && filtered.length > 0}
        aria-controls="country-options"
        aria-activedescendant={open && filtered.length > 0 ? `country-option-${activeIndex}` : undefined}
        aria-label={t("authUI.enrolment.countrySearch")}
        placeholder={t("authUI.enrolment.countrySearch")}
        value={query}
        onFocus={() => setOpen(true)}
        onChange={e => { setQuery(e.target.value); onChange(""); setActiveIndex(0); setOpen(true); }}
        onKeyDown={e => {
          if (e.key === "Escape") setOpen(false);
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setOpen(true);
            setActiveIndex(index => Math.max(0, Math.min(filtered.length - 1, index + (e.key === "ArrowDown" ? 1 : -1))));
          }
          if (e.key === "Enter" && open && filtered.length > 0) {
            e.preventDefault();
            select(filtered[Math.min(activeIndex, filtered.length - 1)]);
          }
        }}
        autoComplete="off"
      />
      {open && filtered.length > 0 && (
        <ul id="country-options" role="listbox" className="absolute z-50 w-full bg-white border border-[#c8a050]/40 rounded-xl shadow-lg mt-1 overflow-auto max-h-52">
          {filtered.map((c, index) => (
            <li
              key={c.value}
              id={`country-option-${index}`}
              role="option"
              aria-selected={c.value === value}
              onMouseDown={() => select(c)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`px-4 py-2 text-base cursor-pointer hover:bg-[#b8892a]/10 text-[#3d2008] ${c.value === value ? "font-medium text-[#7a4a08]" : ""} ${index === activeIndex ? "bg-[#b8892a]/10" : ""}`}
            >
              {c.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const NEPAL_CENTERS_LIST = [
  { id: "kathmandu", nameKey: "nepalCenterKathmandu", loc: "Nanakmath, Balaju" },
  { id: "chitwan",   nameKey: "nepalCenterChitwan",   loc: "Bharatpur, Chitwan" },
  { id: "pokhara",   nameKey: "nepalCenterPokhara",   loc: "Nadipur, Pokhara" },
  { id: "surkhet",   nameKey: "nepalCenterSurkhet",   loc: "Ganesh Chowk, Surkhet" },
  { id: "chatara",   nameKey: "nepalCenterChatara",   loc: "Hanuman Mandir, Chatara" },
];

const INTL_CENTERS_LIST = [
  { id: "canada",    nameKey: "canadaCenter",    loc: "" },
  { id: "uk",        nameKey: "ukCenter",        loc: "" },
  { id: "usa",       nameKey: "usaCenter",       loc: "" },
  { id: "australia", nameKey: "australiaCenter", loc: "" },
];

const GOAL_OPTIONS = [
  { value: "Stress reduction", key: "goalStress" },
  { value: "Mental clarity", key: "goalClarity" },
  { value: "Spiritual growth", key: "goalGrowth" },
  { value: "Emotional healing", key: "goalHealing" },
];
const LANGUAGE_OPTIONS = [
  { value: "English", key: "languageEnglish" },
  { value: "Nepali", key: "languageNepali" },
  { value: "Hindi", key: "languageHindi" },
];

const NEPAL_CENTER_IDS = new Set(["chitwan", "pokhara", "surkhet", "kathmandu", "chatara"]);

const COUNTRIES = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Australia","Austria","Azerbaijan",
  "Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi",
  "Cabo Verde","Cambodia","Cameroon","Canada","Central African Republic","Chad","Chile","China","Colombia","Comoros","Congo (DRC)","Congo (Republic)","Costa Rica","Croatia","Cuba","Cyprus","Czech Republic",
  "Denmark","Djibouti","Dominica","Dominican Republic",
  "Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia",
  "Fiji","Finland","France",
  "Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea","Guinea-Bissau","Guyana",
  "Haiti","Honduras","Hungary",
  "Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy",
  "Jamaica","Japan","Jordan",
  "Kazakhstan","Kenya","Kiribati","Kosovo","Kuwait","Kyrgyzstan",
  "Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg",
  "Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar",
  "Namibia","Nauru","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","North Macedonia","Norway",
  "Oman",
  "Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal",
  "Qatar",
  "Romania","Russia","Rwanda",
  "Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","São Tomé and Príncipe","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia","South Africa","South Korea","South Sudan","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria",
  "Taiwan","Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Tuvalu",
  "Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan",
  "Vanuatu","Vatican City","Venezuela","Vietnam",
  "Yemen",
  "Zambia","Zimbabwe",
];

function getFirstSaturdayOfMonth(year: number, month: number): Date {
  const d = new Date(year, month, 1);
  const daysUntilSat = (6 - d.getDay() + 7) % 7;
  return new Date(year, month, 1 + daysUntilSat);
}

function getUpcomingWorkshops(count = 3) {
  const now = new Date();
  return Array.from({ length: count }, (_, i) => {
    const target = new Date(now.getFullYear(), now.getMonth() + i + 1, 1);
    const start = getFirstSaturdayOfMonth(target.getFullYear(), target.getMonth());
    const end = new Date(start);
    end.setDate(start.getDate() + 4);
    const fmtDay = (d: Date, locale: string) => d.toLocaleString(locale, { weekday: "short" });
    const fmtDate = (d: Date, locale: string) => d.toLocaleString(locale, { day: "numeric", month: "long" });
    const year = start.getFullYear();
    return {
      key: `${year}-${start.getMonth() + 1}`,
      label: (locale: string) => `${fmtDay(start, locale)} ${fmtDate(start, locale)} – ${fmtDay(end, locale)} ${fmtDate(end, locale)} ${year}`,
    };
  });
}

const VEDANTA_STEPS = [
  { num: 1, labelKey: "stepPersonal",   slot: "personal" },
  { num: 2, labelKey: "stepEducation",  slot: "v-education" },
  { num: 3, labelKey: "stepCenter",     slot: "center" },
  { num: 4, labelKey: "stepReference",  slot: "reference" },
  { num: 5, labelKey: "stepLogin",      slot: "login" },
];

const MEDITATION_STEPS = [
  { num: 1, labelKey: "stepPersonal",    slot: "personal" },
  { num: 2, labelKey: "stepExperience",  slot: "m-experience" },
  { num: 3, labelKey: "stepHealth",      slot: "m-health" },
  { num: 4, labelKey: "stepCenter",      slot: "center" },
  { num: 5, labelKey: "stepWorkshop",    slot: "m-workshop" },
  { num: 6, labelKey: "stepReference",   slot: "reference" },
  { num: 7, labelKey: "stepLogin",       slot: "login" },
];

const ic = "w-full bg-white/70 border border-[#c8a050]/40 text-[#3d3830] placeholder-[#b0956a] rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#b8892a] transition-colors";
const sc = `${ic} appearance-none`;
const lc = "block text-base font-semibold text-[#7a4a08] mb-2 leading-snug";
const plc = "block text-sm uppercase tracking-[0.2em] text-[#7a4a08] mb-1.5 font-medium";
const hc = "font-['Cormorant_Garamond'] text-2xl font-light text-[#3d2008] mb-2";
const hint = "text-sm text-[#7a5a30]";

function LoginStep({ program }: { program: Program }) {
  const { t } = useTranslation();
  const { isSignedIn, user } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const b = import.meta.env.BASE_URL;

  useEffect(() => {
    localStorage.setItem("msap_registered_program", program);
    localStorage.setItem("msap_registered_at", new Date().toISOString());
  }, [program]);

  if (isSignedIn) {
    return (
      <div className="text-center py-4 space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#b8892a] flex items-center justify-center mx-auto">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p className="font-['Cormorant_Garamond'] text-2xl font-light text-[#3d2008]">
          {t("authUI.enrolment.alreadySignedIn", { name: user?.firstName || t("authUI.enrolment.dearSeeker") })}
        </p>
        <p className="text-base text-[#7a6252]">
          {t("authUI.enrolment.loggedInAs", { email: user?.primaryEmailAddress?.emailAddress })}
        </p>
        <a
          href={`${basePath}/dashboard`}
          className="inline-block mt-2 px-7 py-2.5 rounded-full bg-[#b8892a] text-white text-base font-medium hover:bg-[#9d7422] transition-colors shadow-md"
        >
          {t("authUI.enrolment.goDashboard")}
        </a>
      </div>
    );
  }

  const fieldStyle = {
    background: "#faf9f6",
    border: "1px solid #d4c4b0",
    color: "#2c1a08",
    fontFamily: "'Inter', sans-serif",
  };
  const onFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "#b8892a";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(184,137,42,0.1)";
  };
  const onBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "#d4c4b0";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <div
      className="rounded-2xl overflow-hidden -mx-1"
      style={{
        background: "rgba(250,249,246,0.97)",
        boxShadow: "0 8px 40px rgba(0,0,0,0.12), 0 0 0 1px rgba(184,137,42,0.15)",
      }}
    >
      {/* Gold top bar */}
      <div className="h-1" style={{ background: "linear-gradient(90deg, #b8892a, #e2b55a, #b8892a)" }} />

      <div className="px-8 py-8">

        {/* Logo + Brand */}
        <div className="flex items-center gap-3 mb-7">
          <img
            src={`${b}images/logo.png`}
            alt={t("authUI.enrolment.logoAlt")}
            className="w-11 h-11 rounded-full object-cover"
          />
          <span style={{ lineHeight: 1.15 }}>
            <span className="block" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 500, color: "#2c1a08" }}>
              {t("authUI.enrolment.brandName")}
            </span>
            <span className="block" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.6rem", fontWeight: 600, color: "#b8892a", letterSpacing: "0.16em", textTransform: "uppercase", marginTop: "2px" }}>
              {t("authUI.enrolment.spiritualAcademy")}
            </span>
          </span>
        </div>

        {/* Heading */}
        <div className="mb-6">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 600, color: "#2c1a08", lineHeight: 1.15 }}>
            {t("authUI.enrolment.joinAcademy")}
          </h2>
          <p className="mt-1 text-base" style={{ color: "#7a6252", fontFamily: "'Inter', sans-serif" }}>
            {t("authUI.enrolment.innerAwakening")}
          </p>
        </div>

        {/* Google button */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl text-base font-medium border transition-all mb-5"
          style={{ border: "1px solid #d4c4b0", color: "#2c1a08", background: "#ffffff", fontFamily: "'Inter', sans-serif" }}
          onMouseOver={e => { e.currentTarget.style.background = "#fdf6ec"; e.currentTarget.style.borderColor = "#b8892a"; }}
          onMouseOut={e => { e.currentTarget.style.background = "#ffffff"; e.currentTarget.style.borderColor = "#d4c4b0"; }}
        >
          <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
            <path d="M17.64 9.2045C17.64 8.5663 17.5827 7.9527 17.4764 7.3636H9V10.845H13.8436C13.635 11.97 13.0009 12.9231 12.0477 13.5613V15.8195H14.9564C16.6582 14.2527 17.64 11.9454 17.64 9.2045Z" fill="#4285F4"/>
            <path d="M9 18C11.43 18 13.4673 17.1941 14.9564 15.8195L12.0477 13.5613C11.2418 14.1013 10.2109 14.4204 9 14.4204C6.65591 14.4204 4.67182 12.8372 3.96409 10.71H0.957275V13.0418C2.43818 15.9831 5.48182 18 9 18Z" fill="#34A853"/>
            <path d="M3.96409 10.71C3.78409 10.17 3.68182 9.5932 3.68182 9C3.68182 8.4068 3.78409 7.83 3.96409 7.29V4.9582H0.957275C0.347727 6.1732 0 7.5477 0 9C0 10.4523 0.347727 11.8268 0.957275 13.0418L3.96409 10.71Z" fill="#FBBC05"/>
            <path d="M9 3.5795C10.3214 3.5795 11.5077 4.0336 12.4405 4.9255L15.0218 2.3441C13.4632 0.8918 11.4259 0 9 0C5.48182 0 2.43818 2.0168 0.957275 4.9582L3.96409 7.29C4.67182 5.1627 6.65591 3.5795 9 3.5795Z" fill="#EA4335"/>
          </svg>
          {t("authUI.enrolment.continueGoogle")}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px" style={{ background: "#e8dece" }} />
          <span className="text-sm tracking-widest" style={{ color: "#b0a090", fontFamily: "'Inter', sans-serif" }}>{t("authUI.enrolment.or")}</span>
          <div className="flex-1 h-px" style={{ background: "#e8dece" }} />
        </div>

        {/* Fields */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#5a5248", fontFamily: "'Inter', sans-serif" }}>{t("authUI.enrolment.firstName")}</label>
              <input type="text" placeholder="Arjun" autoComplete="given-name"
                className="w-full px-4 py-3 rounded-xl text-base border outline-none transition-all"
                style={fieldStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#5a5248", fontFamily: "'Inter', sans-serif" }}>{t("authUI.enrolment.lastName")}</label>
              <input type="text" placeholder="Sharma" autoComplete="family-name"
                className="w-full px-4 py-3 rounded-xl text-base border outline-none transition-all"
                style={fieldStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "#5a5248", fontFamily: "'Inter', sans-serif" }}>{t("authUI.enrolment.emailAddress")}</label>
            <input type="email" placeholder="you@example.com" autoComplete="email"
              className="w-full px-4 py-3 rounded-xl text-base border outline-none transition-all"
              style={fieldStyle} onFocus={onFocus} onBlur={onBlur} />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "#5a5248", fontFamily: "'Inter', sans-serif" }}>{t("authUI.enrolment.password")}</label>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} aria-label={t("authUI.enrolment.password")} placeholder={t("authUI.enrolment.minimumPassword")} autoComplete="new-password"
                className="w-full px-4 py-3 pr-11 rounded-xl text-base border outline-none transition-all"
                style={fieldStyle}
                onFocus={onFocus} onBlur={onBlur} />
              <button type="button" onClick={() => setShowPassword(v => !v)} aria-label={t(showPassword ? "authUI.enrolment.hidePassword" : "authUI.enrolment.showPassword")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2" style={{ color: "#9a8070" }}>
                {showPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
              </button>
            </div>
          </div>
        </div>

        {/* Create Account */}
        <button type="button"
          className="w-full py-3.5 mt-5 rounded-xl text-white text-base font-medium tracking-wide transition-all"
          style={{ background: "#b8892a", fontFamily: "'Inter', sans-serif", boxShadow: "0 4px 14px rgba(184,137,42,0.35)" }}
          onMouseOver={e => { e.currentTarget.style.background = "#9d7422"; }}
          onMouseOut={e => { e.currentTarget.style.background = "#b8892a"; }}
        >
          {t("authUI.enrolment.createAccount")}
        </button>

        {/* Terms */}
        <p className="mt-3.5 text-center text-sm leading-relaxed" style={{ color: "#9a8070", fontFamily: "'Inter', sans-serif" }}>
          {t("authUI.enrolment.termsIntro")}{" "}
          <span className="underline cursor-pointer" style={{ color: "#b8892a" }}>{t("authUI.enrolment.terms")}</span>
          {" & "}
          <span className="underline cursor-pointer" style={{ color: "#b8892a" }}>{t("authUI.enrolment.privacyPolicy")}</span>
        </p>

        {/* Sign in link */}
        <p className="mt-4 text-center text-base" style={{ color: "#7a6252", fontFamily: "'Inter', sans-serif" }}>
          {t("authUI.enrolment.alreadyAccount")}{" "}
          <a href={`${basePath}/sign-in`} className="font-medium" style={{ color: "#b8892a" }}>{t("authUI.enrolment.signIn")}</a>
        </p>

      </div>

      {/* Bottom attribution */}
      <div className="py-3 text-center" style={{ background: "#f0ebe0" }}>
        <p className="text-xs tracking-widest uppercase" style={{ color: "#b0956a", fontFamily: "'Inter', sans-serif" }}>
          {t("authUI.enrolment.attribution")}
        </p>
      </div>
    </div>
  );
}

export default function EnrolmentForm({ program }: { program: Program }) {
  const { t, i18n } = useTranslation();
  const STEPS = program === "vedanta" ? VEDANTA_STEPS : MEDITATION_STEPS;
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setFormState] = useState({
    firstName: "", lastName: "", gender: "", dob: "", mobile: "", placeOfBirth: "",
    education: "", educationMajor: "", profession: "",
    occupation: "",
    meditatedBefore: "", meditationTypes: "",
    goals: [] as string[], goalsOther: "",
    hasInjuries: "", injuriesDesc: "", instructorAwareness: "",
    country: "", center: "", workshopDate: "", languages: [] as string[], languagesOther: "",
    refererName: "", refererRelation: "", refererMobile: "",
    email: "", password: "",
  });

  const set = (k: string, v: string) => setFormState(f => ({ ...f, [k]: v }));
  const toggleGoal = (g: string) => setFormState(f => ({
    ...f,
    goals: f.goals.includes(g) ? f.goals.filter(x => x !== g) : [...f.goals, g],
  }));
  const toggleLanguage = (l: string) => setFormState(f => ({
    ...f,
    languages: f.languages.includes(l) ? f.languages.filter(x => x !== l) : [...f.languages, l],
  }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const slot = STEPS[step - 1]?.slot;

  if (submitted) {
    return (
      <div className="max-w-md mx-auto text-center bg-white border border-[#b8892a]/30 rounded-2xl p-10 shadow-sm">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-px w-10 bg-[#b8892a]" />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C12 2 15 9 22 12C22 12 15 15 12 22C12 22 9 15 2 12C2 12 9 9 12 2Z" stroke="#b8892a" strokeWidth="1.2" fill="none"/>
          </svg>
          <div className="h-px w-10 bg-[#b8892a]" />
        </div>
        <p className="font-['Cormorant_Garamond'] text-2xl font-light text-[#3d3830]">{t("authUI.enrolment.registrationSubmitted")}</p>
        <p className="text-base text-[#7a7068] mt-3">{t("authUI.enrolment.registrationReceived")}</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">

      {/* Step progress bar */}
      <div className="flex items-center mb-10">
        {STEPS.map((s, i) => (
          <div key={s.num} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-200 ${
                step > s.num ? "bg-[#2e1405] text-white" : step === s.num ? "bg-[#2e1405] text-white ring-2 ring-[#2e1405]/30" : "bg-white text-[#a09080] border border-[#ddd0b8]"
              }`}>
                {step > s.num ? "✓" : s.num}
              </div>
               <span className={`text-xs uppercase tracking-wider hidden sm:block ${step === s.num ? "text-[#2e1405]" : "text-[#5a3010]"}`}>{t(`authUI.enrolment.${s.labelKey}`)}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-px mx-1 mb-4 transition-colors duration-200 ${step > s.num ? "bg-[#7a4a08]" : "bg-[#2e1405]/25"}`} />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="bg-[#fdf6ec]/90 backdrop-blur-sm border border-[#c8a050]/30 rounded-2xl p-7 space-y-5 min-h-[520px] flex flex-col justify-start">

          {/* ── SHARED: Personal ── */}
          {slot === "personal" && <>
            <p className={hc}>{t("authUI.enrolment.personalDetails")}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={plc}>{t("authUI.enrolment.firstName")} *</label>
                <input required className={ic} value={form.firstName} onChange={e => set("firstName", e.target.value)} />
              </div>
              <div>
                <label className={plc}>{t("authUI.enrolment.lastName")} *</label>
                <input required className={ic} value={form.lastName} onChange={e => set("lastName", e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={plc}>{t("authUI.enrolment.gender")} *</label>
                <select required className={sc} value={form.gender} onChange={e => set("gender", e.target.value)}>
                  <option value="">{t("authUI.enrolment.select")}</option>
                  <option value="Male">{t("authUI.enrolment.male")}</option>
                  <option value="Female">{t("authUI.enrolment.female")}</option>
                  <option value="Other">{t("authUI.enrolment.other")}</option>
                </select>
              </div>
              <div>
                <label className={plc}>{t("authUI.enrolment.dateOfBirth")} *</label>
                <input required type="date" className={ic} value={form.dob} onChange={e => set("dob", e.target.value)} />
              </div>
            </div>
            <div>
              <label className={plc}>{t("authUI.enrolment.mobileNumber")} *</label>
              <input required className={ic} placeholder="+1 555 000 0000" value={form.mobile} onChange={e => set("mobile", e.target.value)} />
            </div>
            {program === "meditation" && (
              <div>
                <label className={plc}>{t("authUI.enrolment.occupation")}</label>
                <input className={ic} placeholder={t("authUI.enrolment.occupationExample")} value={form.occupation} onChange={e => set("occupation", e.target.value)} />
              </div>
            )}
            <div>
              <label className={plc}>{t("authUI.enrolment.countryYouLive")}</label>
              <CountryCombobox value={form.country} onChange={v => set("country", v)} selectClass={sc} inputClass={ic} />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <label className={plc}>{t("authUI.enrolment.languagesSpoken")}</label>
                <span className="text-sm text-[#a07840] italic">{t("authUI.enrolment.selectAll")}</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-1">
                {LANGUAGE_OPTIONS.map(l => (
                  <label key={l.value} className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-xl border transition-colors ${
                    form.languages.includes(l.value) ? "border-[#b8892a] bg-[#b8892a]/10" : "border-[#c8a050]/40 bg-white/40 hover:border-[#b8892a]/50"
                  }`}>
                    <input type="checkbox" checked={form.languages.includes(l.value)} onChange={() => toggleLanguage(l.value)} className="accent-[#b8892a] w-4 h-4 shrink-0" />
                    <span className="text-base text-[#3d2008]">{t(`authUI.enrolment.${l.key}`)}</span>
                  </label>
                ))}
                <label className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-xl border transition-colors ${
                  form.languages.includes("Other") ? "border-[#b8892a] bg-[#b8892a]/10" : "border-[#c8a050]/40 bg-white/40 hover:border-[#b8892a]/50"
                }`}>
                  <input type="checkbox" checked={form.languages.includes("Other")} onChange={() => toggleLanguage("Other")} className="accent-[#b8892a] w-4 h-4 shrink-0" />
                  <span className="text-base text-[#3d2008]">{t("authUI.enrolment.other")}</span>
                </label>
              </div>
              {form.languages.includes("Other") && (
                <input className={`${ic} mt-2`} placeholder={t("authUI.enrolment.specifyLanguages")} value={form.languagesOther} onChange={e => set("languagesOther", e.target.value)} />
              )}
            </div>
          </>}

          {/* ── VEDANTA: Education & Background ── */}
          {slot === "v-education" && <>
            <p className={hc}>{t("authUI.enrolment.educationBackground")}</p>
            <div>
              <label className={lc}>{t("authUI.enrolment.highestEducation")} *</label>
              <select required className={sc} value={form.education} onChange={e => set("education", e.target.value)}>
                <option value="">{t("authUI.enrolment.selectLevel")}</option>
                {[
                  ["None", "educationNone"], ["Primary", "educationPrimary"],
                  ["Secondary (1–10 Class)", "educationSecondary"], ["Higher Secondary (11–12 Class)", "educationHigherSecondary"],
                  ["Bachelor", "educationBachelor"], ["Masters", "educationMasters"], ["PhD", "educationPhd"],
                ].map(([value, key]) => <option key={value} value={value}>{t(`authUI.enrolment.${key}`)}</option>)}
              </select>
            </div>
            <div>
              <label className={lc}>{t("authUI.enrolment.educationMajor")}</label>
              <input className={ic} placeholder={t("authUI.enrolment.majorExample")} value={form.educationMajor} onChange={e => set("educationMajor", e.target.value)} />
              <p className={`${hint} mt-1`}>{t("authUI.enrolment.beSpecific")}</p>
            </div>
            <div>
              <label className={lc}>{t("authUI.enrolment.occupation")}</label>
              <input className={ic} placeholder={t("authUI.enrolment.occupationExample")} value={form.profession} onChange={e => set("profession", e.target.value)} />
            </div>
          </>}

          {/* ── MEDITATION: Experience & Goals ── */}
          {slot === "m-experience" && <>
            <p className={hc}>{t("authUI.enrolment.meditationExperienceGoals")}</p>
            <div>
              <label className={lc}>{t("authUI.enrolment.practicedMeditation")} *</label>
              <div className="flex gap-6 mt-2">
                {["Yes", "No"].map(v => (
                  <label key={v} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" required name="meditatedBefore" value={v} checked={form.meditatedBefore === v} onChange={() => set("meditatedBefore", v)} className="accent-[#b8892a] w-4 h-4" />
                    <span className="text-base text-[#3d2008]">{t(v === "Yes" ? "authUI.enrolment.yes" : "authUI.enrolment.no")}</span>
                  </label>
                ))}
              </div>
            </div>
            {form.meditatedBefore === "Yes" && (
              <div>
                <label className={lc}>{t("authUI.enrolment.traditionsPracticed")} <span className="normal-case tracking-normal font-normal text-[#7a5a30]">({t("authUI.enrolment.optional")})</span></label>
                <textarea rows={2} className={`${ic} resize-none`} placeholder={t("authUI.enrolment.traditionsExample")} value={form.meditationTypes} onChange={e => set("meditationTypes", e.target.value)} />
              </div>
            )}
            <div>
              <label className={lc}>{t("authUI.enrolment.goalsJoining")}</label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {GOAL_OPTIONS.map(g => (
                  <label key={g.value} className={`flex items-center gap-2.5 cursor-pointer px-3 py-2.5 rounded-xl border transition-colors ${
                    form.goals.includes(g.value) ? "border-[#b8892a] bg-[#b8892a]/10" : "border-[#c8a050]/40 bg-white/40 hover:border-[#b8892a]/50"
                  }`}>
                    <input type="checkbox" checked={form.goals.includes(g.value)} onChange={() => toggleGoal(g.value)} className="accent-[#b8892a] w-4 h-4 shrink-0" />
                    <span className="text-base text-[#3d2008]">{t(`authUI.enrolment.${g.key}`)}</span>
                  </label>
                ))}
              </div>
              <div className="mt-3">
                <label className={lc}>{t("authUI.enrolment.other")}</label>
                <input className={ic} placeholder={t("authUI.enrolment.describe")} value={form.goalsOther} onChange={e => set("goalsOther", e.target.value)} />
              </div>
            </div>
          </>}

          {/* ── MEDITATION: Health Information ── */}
          {slot === "m-health" && <>
            <p className={hc}>{t("authUI.enrolment.healthInfo")}</p>
            <div>
              <label className="block text-base font-semibold text-[#7a4a08] mb-2 leading-snug">{t("authUI.enrolment.injuriesQuestion")} *</label>
              <div className="flex gap-6 mt-2">
                {["Yes", "No"].map(v => (
                  <label key={v} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" required name="hasInjuries" value={v} checked={form.hasInjuries === v} onChange={() => set("hasInjuries", v)} className="accent-[#b8892a] w-4 h-4" />
                    <span className="text-base text-[#3d2008]">{t(v === "Yes" ? "authUI.enrolment.yes" : "authUI.enrolment.no")}</span>
                  </label>
                ))}
              </div>
            </div>
            {form.hasInjuries === "Yes" && (
              <div>
                <label className={lc}>{t("authUI.enrolment.pleaseDescribe")}</label>
                <textarea rows={2} className={`${ic} resize-none`} value={form.injuriesDesc} onChange={e => set("injuriesDesc", e.target.value)} />
              </div>
            )}
            <div>
              <label className="block text-base font-semibold text-[#7a4a08] mb-2 leading-snug">{t("authUI.enrolment.wellbeingQuestion")}</label>
              <textarea rows={3} className={`${ic} resize-none`} placeholder={t("authUI.enrolment.instructorSupport")} value={form.instructorAwareness} onChange={e => set("instructorAwareness", e.target.value)} />
            </div>
            <div className="bg-[#f5ece0]/70 border border-[#c8a050]/20 rounded-xl p-4 space-y-2.5">
              <p className="text-sm text-[#7a5a30] leading-relaxed">
                {t("authUI.enrolment.healthVoluntary")}
              </p>
              <p className="text-sm text-[#7a5a30] leading-relaxed">
                {t("authUI.enrolment.healthDisclaimer")}
              </p>
            </div>
          </>}

          {/* ── SHARED: Center ── */}
          {slot === "center" && <>
            <p className={hc}>{t("authUI.enrolment.preferredCenter")}</p>
            <p className={`${hint} mb-4`}>{t("authUI.enrolment.selectClosestCenter")}</p>
            <div className="space-y-4">
              {[{ labelKey: "nepal", list: NEPAL_CENTERS_LIST }, { labelKey: "international", list: INTL_CENTERS_LIST }].map(group => (
                <div key={group.labelKey}>
                  <p className="text-base uppercase tracking-[0.2em] text-[#b8892a] font-medium mb-2">{t(`authUI.enrolment.${group.labelKey}`)}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {group.list.map(c => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => set("center", c.id)}
                        className={`text-left px-4 py-3 rounded-xl border transition-colors duration-150 ${
                          form.center === c.id
                            ? "border-[#b8892a] bg-[#b8892a]/10"
                            : "border-[#c8a050]/40 bg-white/50 hover:border-[#b8892a]/60"
                        }`}
                      >
                        <p className={`text-base font-medium ${form.center === c.id ? "text-[#7a4a08]" : "text-[#3d2008]"}`}>{t(`authUI.enrolment.${c.nameKey}`)}</p>
                        {c.loc && <p className="text-sm text-[#7a5a30] mt-0.5">{c.loc}</p>}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>}

          {/* ── MEDITATION: Workshop Dates ── */}
          {slot === "m-workshop" && (() => {
            const isNepal = NEPAL_CENTER_IDS.has(form.center);
            const workshops = getUpcomingWorkshops(3);
            const dateLocale = i18n.resolvedLanguage === "ne" ? "ne-NP" : i18n.resolvedLanguage === "hi" ? "hi-IN" : "en-GB";
            return <>
              <p className={hc}>{t("authUI.enrolment.workshopDates")}</p>
              <p className={`${hint} mb-1`}>
                {isNepal
                  ? t("authUI.enrolment.nepalWorkshopInfo")
                  : t("authUI.enrolment.onlineWorkshopInfo")}
              </p>

              <div className="flex flex-col gap-3 mt-3">
                {workshops.map(w => (
                  <button
                    type="button"
                    key={w.key}
                    onClick={() => set("workshopDate", w.key)}
                    className={`text-left px-5 py-4 rounded-xl border transition-colors duration-150 flex items-center justify-between ${
                      form.workshopDate === w.key
                        ? "border-[#b8892a] bg-[#b8892a]/10"
                        : "border-[#c8a050]/40 bg-white/50 hover:border-[#b8892a]/60"
                    }`}
                  >
                    <div>
                       <p className={`text-base font-semibold ${form.workshopDate === w.key ? "text-[#7a4a08]" : "text-[#3d2008]"}`}>{w.label(dateLocale)}</p>
                       <p className="text-sm text-[#7a5a30] mt-0.5">{isNepal ? t("authUI.enrolment.inPersonFiveDays") : t("authUI.enrolment.onlineFiveDays")}</p>
                    </div>
                    {form.workshopDate === w.key && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17l-5-5" stroke="#b8892a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </>;
          })()}

          {/* ── SHARED: Reference ── */}
          {slot === "reference" && <>
            <p className={hc}>{t("authUI.enrolment.referredBy")}</p>
            <p className={`${hint} mb-3`}>{t("authUI.enrolment.referralIntro")}</p>
            <div>
              <label className={plc}>{t("authUI.enrolment.referrerFullName")}</label>
              <input className={ic} value={form.refererName} onChange={e => set("refererName", e.target.value)} />
            </div>
            <div>
              <label className={plc}>{t("authUI.enrolment.relationship")}</label>
              <input className={ic} placeholder={t("authUI.enrolment.relationshipExample")} value={form.refererRelation} onChange={e => set("refererRelation", e.target.value)} />
            </div>
            <div>
              <label className={plc}>{t("authUI.enrolment.referrerMobile")}</label>
              <input className={ic} placeholder="+1 555 000 0000" value={form.refererMobile} onChange={e => set("refererMobile", e.target.value)} />
            </div>
          </>}

          {/* ── SHARED: Login ── */}
          {slot === "login" && <LoginStep program={program} />}

        </div>

        {/* Navigation — hidden on login step (Clerk handles submission) */}
        {slot !== "login" && (
          <div className="flex justify-between mt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(s => s - 1)}
                className="px-6 py-2.5 rounded-full border border-[#c8a050]/50 text-base text-[#7a4a08] hover:border-[#b8892a] transition-colors"
              >
                {t("authUI.enrolment.back")}
              </button>
            ) : <div />}
            {step < STEPS.length ? (
              <button
                type="button"
                onClick={() => setStep(s => s + 1)}
                className="px-8 py-2.5 rounded-full bg-[#2e1405] text-white text-base hover:bg-[#4a2008] transition-colors"
              >
                {t("authUI.enrolment.continue")}
              </button>
            ) : (
              <button
                type="submit"
                className="px-8 py-2.5 rounded-full bg-[#b8892a] text-white text-base hover:bg-[#9d7422] transition-colors shadow-md"
              >
                {t("authUI.enrolment.submitRegistration")}
              </button>
            )}
          </div>
        )}
        {slot === "login" && step > 1 && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setStep(s => s - 1)}
              className="px-6 py-2.5 rounded-full border border-[#c8a050]/50 text-base text-[#7a4a08] hover:border-[#b8892a] transition-colors"
            >
              {t("authUI.enrolment.back")}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
