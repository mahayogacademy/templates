import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Laptop, Flame, BookOpen, Users, Heart, Sun, ArrowRight, Mail } from "lucide-react";

const b = import.meta.env.BASE_URL;

const ROLES = [
  {
    key: "ashram",
    icon: Sun,
    title: "Ashram Seva",
    img: `${b}images/volunteer-ashram-seva.png`,
  },
  {
    key: "events",
    icon: Flame,
    title: "Events & Sacred Festivals",
    img: `${b}images/volunteer-festivals.png`,
  },
  {
    key: "teaching",
    icon: BookOpen,
    title: "Teaching & Education",
    img: `${b}images/volunteer-teaching.png`,
  },
  {
    key: "digital",
    icon: Laptop,
    title: "Digital & Communications",
    img: `${b}images/volunteer-digital.png`,
  },
  {
    key: "outreach",
    icon: Heart,
    title: "Outreach & Community",
    img: `${b}images/volunteer-outreach.png`,
  },
  {
    key: "administration",
    icon: Users,
    title: "Administration & Coordination",
    img: `${b}images/volunteer-admin.png`,
  },
];

const QUALITIES = ["vedicInterest", "sattvic", "reliability"];

export default function Volunteer() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", role: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = t("supportUI.volunteer.validation.name");
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = t("supportUI.volunteer.validation.email");
    if (!form.role) e.role = t("supportUI.volunteer.validation.role");
    if (!form.message.trim() || form.message.trim().length < 10)
      e.message = t("supportUI.volunteer.validation.message");
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  }

  function handleChange(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] font-['Inter']">
      <Nav />

      {/* ── HERO ── */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <img
          src={`${b}images/volunteer-hero.png`}
          alt={t("supportUI.volunteer.images.hero")}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0803]/75 via-[#2c1205]/45 to-[#faf9f6]" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#e8c56a]/60" />
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" fill="#e8c56a" fillOpacity="0.8"/>
            </svg>
            <div className="h-px w-10 bg-[#e8c56a]/60" />
          </div>
          <p className="text-[#e8c56a] text-xs uppercase tracking-[0.35em] font-medium mb-4">
            {t("supportUI.volunteer.brand")}
          </p>
          <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-white font-light leading-tight mb-4">
            {t("supportUI.volunteer.hero.title")} <span className="text-[#e8c56a]">{t("supportUI.volunteer.hero.emphasis")}</span>
          </h1>
          <p className="text-white/75 text-sm uppercase tracking-[0.2em]">
            {t("supportUI.volunteer.hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── WHY VOLUNTEER ── */}
      <section className="py-20 px-6 bg-[#faf9f6]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.volunteer.why.kicker")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("supportUI.volunteer.why.title")}</h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-5 text-[#4a3728] text-base leading-relaxed">
              <p>
                {t("supportUI.volunteer.why.paragraphOneBefore")} <span className="font-medium text-[#2c1a08]">{t("supportUI.volunteer.why.emphasis")}</span>{t("supportUI.volunteer.why.paragraphOneAfter")}
              </p>
              <p>
                {t("supportUI.volunteer.why.paragraphTwo")}
              </p>
              <p>
                {t("supportUI.volunteer.why.paragraphThree")}
              </p>

              {/* What you receive */}
              <div className="bg-[#f4ede0] rounded-2xl px-6 py-5 space-y-3 mt-2">
                <p className="text-[#b8892a] text-sm uppercase tracking-[0.25em] font-medium">{t("supportUI.volunteer.benefits.title")}</p>
                {[
                  "wisdom",
                  "guidance",
                  "access",
                  "community",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-base text-[#4a3728]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#b8892a] mt-1.5 flex-shrink-0" />
                    <p>{t(`supportUI.volunteer.benefits.${item}`)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo */}
            <div className="rounded-3xl overflow-hidden h-full min-h-[320px]">
              <img
                src={`${b}images/volunteer-why.png`}
                alt={t("supportUI.volunteer.images.why")}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SIX ROLES ── */}
      <section className="py-20 px-6 bg-[#f4ede0]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.volunteer.roles.kicker")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("supportUI.volunteer.roles.title")}</h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROLES.map(({ icon: Icon, key, img }) => (
              <div key={key} className="bg-white rounded-2xl overflow-hidden border border-[#b8892a]/15 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-44 overflow-hidden">
                  <img
                    src={img}
                    alt={t(`supportUI.volunteer.roles.items.${key}.alt`)}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-full bg-[#b8892a]/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-[#b8892a]" />
                    </div>
                    <h3 className="font-['Cormorant_Garamond'] text-xl text-[#2c1a08] font-medium">{t(`supportUI.volunteer.roles.items.${key}.title`)}</h3>
                  </div>
                  <p className="text-[#6a5c48] text-sm leading-relaxed">{t(`supportUI.volunteer.roles.items.${key}.description`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO CAN VOLUNTEER ── */}
      <section className="py-20 px-6 bg-[#faf9f6]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#b8892a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.volunteer.who.kicker")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#2c1a08] font-light">{t("supportUI.volunteer.who.title")}</h2>
            <div className="w-12 h-px bg-[#b8892a]/40 mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-[#4a3728] text-base leading-relaxed">
                {t("supportUI.volunteer.who.paragraphOne")}
              </p>
              <p className="text-[#4a3728] text-base leading-relaxed">
                {t("supportUI.volunteer.who.paragraphTwo")}
              </p>
            </div>
            <div className="space-y-3">
              {QUALITIES.map((q) => (
                <div key={q} className="flex items-start gap-3 bg-[#f4ede0] rounded-xl px-5 py-3.5">
                  <div className="w-2 h-2 rounded-full bg-[#b8892a] mt-1.5 flex-shrink-0" />
                  <p className="text-[#4a3728] text-base leading-relaxed">{t(`supportUI.volunteer.who.qualities.${q}`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── APPLY FORM ── */}
      <section className="relative py-20 px-6 overflow-hidden">
        {/* Background photo */}
        <img
          src={`${import.meta.env.BASE_URL}images/volunteer-hero.png`}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Warm dark overlay */}
        <div className="absolute inset-0 bg-[#1a0c03]/80" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#e8c56a] text-xs uppercase tracking-[0.3em] font-medium mb-3">{t("supportUI.volunteer.form.kicker")}</p>
            <h2 className="font-['Cormorant_Garamond'] text-4xl text-white font-light">{t("supportUI.volunteer.form.title")}</h2>
            <p className="text-white/60 text-sm mt-3">
              {t("supportUI.volunteer.form.intro")}
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#b8892a]/20 flex items-center justify-center mx-auto mb-5">
                <Heart size={24} className="text-[#b8892a]" />
              </div>
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-white font-light mb-3">{t("supportUI.volunteer.success.title")}</h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-md mx-auto">
                {t("supportUI.volunteer.success.message")}
              </p>
              <Link href="/">
                <button className="mt-8 inline-flex items-center gap-2 border border-[#b8892a]/40 text-[#e8c56a] px-6 py-2.5 rounded-full text-sm hover:bg-[#b8892a]/10 transition-colors">
                  {t("supportUI.volunteer.success.home")} <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="volunteer-name" className="block text-[#e8c56a] text-sm uppercase tracking-widest mb-2">{t("supportUI.volunteer.form.name")}</label>
                <input
                  id="volunteer-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder={t("supportUI.volunteer.form.namePlaceholder")}
                  className="w-full bg-[#faf6ef] border border-[#e8dece] rounded-xl px-4 py-3 text-[#2c1a08] placeholder-[#7a6250] text-base focus:outline-none focus:border-[#b8892a] transition-colors"
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="volunteer-email" className="block text-[#e8c56a] text-sm uppercase tracking-widest mb-2">{t("supportUI.volunteer.form.email")}</label>
                <input
                  id="volunteer-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder={t("supportUI.volunteer.form.emailPlaceholder")}
                  className="w-full bg-[#faf6ef] border border-[#e8dece] rounded-xl px-4 py-3 text-[#2c1a08] placeholder-[#7a6250] text-base focus:outline-none focus:border-[#b8892a] transition-colors"
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Role interest */}
              <div>
                <label htmlFor="volunteer-role" className="block text-[#e8c56a] text-sm uppercase tracking-widest mb-2">{t("supportUI.volunteer.form.role")}</label>
                <select
                  id="volunteer-role"
                  value={form.role}
                  onChange={(e) => handleChange("role", e.target.value)}
                  className="w-full bg-[#faf6ef] border border-[#e8dece] rounded-xl px-4 py-3 text-[#2c1a08] text-base focus:outline-none focus:border-[#b8892a] transition-colors appearance-none"
                >
                  <option value="" disabled>{t("supportUI.volunteer.form.rolePlaceholder")}</option>
                  {ROLES.map(({ title }) => (
                    <option key={title} value={title}>{t(`supportUI.volunteer.roles.byValue.${title}`)}</option>
                  ))}
                  <option value="Open to Any">{t("supportUI.volunteer.form.openToAny")}</option>
                </select>
                {errors.role && <p className="text-red-400 text-xs mt-1">{errors.role}</p>}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="volunteer-message" className="block text-[#e8c56a] text-sm uppercase tracking-widest mb-2">{t("supportUI.volunteer.form.message")}</label>
                <textarea
                  id="volunteer-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder={t("supportUI.volunteer.form.messagePlaceholder")}
                  className="w-full bg-[#faf6ef] border border-[#e8dece] rounded-xl px-4 py-3 text-[#2c1a08] placeholder-[#7a6250] text-base focus:outline-none focus:border-[#b8892a] transition-colors resize-none"
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#b8892a] hover:bg-[#a07820] text-white font-medium py-4 rounded-2xl transition-colors text-sm tracking-wide"
              >
                <Mail size={15} />
                {t("supportUI.volunteer.form.submit")}
              </button>

              <p className="text-[#7a6e5a] text-sm text-center">
                {t("supportUI.volunteer.form.responseTime")}
              </p>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
