import { useState } from "react";
import { Link } from "wouter";
import { Eye, EyeOff } from "lucide-react";
import { useTranslation } from "react-i18next";

const b = import.meta.env.BASE_URL;

export default function SignUpPage() {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden py-8">

      {/* ── Back link ── */}
      <Link href="/">
        <span
          className="absolute top-5 left-6 z-20 flex items-center gap-2 text-sm cursor-pointer transition-opacity opacity-70 hover:opacity-100"
          style={{ color: "rgba(255,240,210,0.9)", fontFamily: "'Inter', sans-serif" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {t("authUI.signUp.backToSite")}
        </span>
      </Link>

      {/* ── Background ── */}
      <img
        src={`${b}images/hero-nepal-landscape.png`}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(160deg, rgba(20,10,4,0.55) 0%, rgba(44,26,8,0.72) 100%)" }}
      />

      {/* ── Card ── */}
      <div
        className="relative z-10 w-full max-w-[540px] mx-4 rounded-2xl overflow-hidden"
        style={{
          background: "rgba(250, 249, 246, 0.97)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(184,137,42,0.15)",
        }}
      >
        {/* Gold top bar */}
        <div className="h-1" style={{ background: "linear-gradient(90deg, #b8892a, #e2b55a, #b8892a)" }} />

        <div className="px-10 py-10">

          {/* Logo + Brand */}
          <Link href="/">
            <span className="flex items-center gap-3 cursor-pointer mb-8 group">
              <img
                src={`${b}images/logo.png`}
                alt={t("authUI.enrolment.logoAlt")}
                className="w-12 h-12 rounded-full object-cover"
              />
              <span style={{ lineHeight: 1.15 }}>
                <span className="block group-hover:text-[#7a5518] transition-colors" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", fontWeight: 500, color: "#2c1a08", letterSpacing: "0.03em" }}>
                  {t("authUI.signUp.brandName")}
                </span>
                <span className="block" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.62rem", fontWeight: 600, color: "#b8892a", letterSpacing: "0.16em", textTransform: "uppercase", marginTop: "3px" }}>
                  {t("authUI.signUp.spiritualAcademy")}
                </span>
              </span>
            </span>
          </Link>

          {/* Heading */}
          <div className="mb-8">
            <h1
              className="text-4xl font-semibold"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2c1a08" }}
            >
              {t("authUI.signUp.joinAcademy")}
            </h1>
            <p className="mt-1.5 text-base" style={{ color: "#7a6252", fontFamily: "'Inter', sans-serif" }}>
              {t("authUI.signUp.innerAwakening")}
            </p>
          </div>

          {/* Google button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl text-base font-medium border transition-all mb-5"
            style={{ border: "1px solid #d4c4b0", color: "#2c1a08", background: "#ffffff", fontFamily: "'Inter', sans-serif" }}
            onMouseOver={(e) => { e.currentTarget.style.background = "#fdf6ec"; e.currentTarget.style.borderColor = "#b8892a"; }}
            onMouseOut={(e) => { e.currentTarget.style.background = "#ffffff"; e.currentTarget.style.borderColor = "#d4c4b0"; }}
          >
            <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2045C17.64 8.5663 17.5827 7.9527 17.4764 7.3636H9V10.845H13.8436C13.635 11.97 13.0009 12.9231 12.0477 13.5613V15.8195H14.9564C16.6582 14.2527 17.64 11.9454 17.64 9.2045Z" fill="#4285F4"/>
              <path d="M9 18C11.43 18 13.4673 17.1941 14.9564 15.8195L12.0477 13.5613C11.2418 14.1013 10.2109 14.4204 9 14.4204C6.65591 14.4204 4.67182 12.8372 3.96409 10.71H0.957275V13.0418C2.43818 15.9831 5.48182 18 9 18Z" fill="#34A853"/>
              <path d="M3.96409 10.71C3.78409 10.17 3.68182 9.5932 3.68182 9C3.68182 8.4068 3.78409 7.83 3.96409 7.29V4.9582H0.957275C0.347727 6.1732 0 7.5477 0 9C0 10.4523 0.347727 11.8268 0.957275 13.0418L3.96409 10.71Z" fill="#FBBC05"/>
              <path d="M9 3.5795C10.3214 3.5795 11.5077 4.0336 12.4405 4.9255L15.0218 2.3441C13.4632 0.8918 11.4259 0 9 0C5.48182 0 2.43818 2.0168 0.957275 4.9582L3.96409 7.29C4.67182 5.1627 6.65591 3.5795 9 3.5795Z" fill="#EA4335"/>
            </svg>
            {t("authUI.signUp.continueGoogle")}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px" style={{ background: "#e8dece" }} />
            <span className="text-sm tracking-widest" style={{ color: "#b0a090", fontFamily: "'Inter', sans-serif" }}>{t("authUI.signUp.or")}</span>
            <div className="flex-1 h-px" style={{ background: "#e8dece" }} />
          </div>

          {/* Form */}
          <div className="flex flex-col gap-5">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2 tracking-wide" style={{ color: "#5a5248", fontFamily: "'Inter', sans-serif" }}>
                  {t("authUI.signUp.firstName")}
                </label>
                <input
                  type="text"
                  placeholder="Arjun"
                  autoComplete="given-name"
                  className="w-full px-4 py-3.5 rounded-xl text-base border outline-none transition-all"
                  style={{ background: "#faf9f6", border: "1px solid #d4c4b0", color: "#2c1a08", fontFamily: "'Inter', sans-serif" }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "#b8892a"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(184,137,42,0.1)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "#d4c4b0"; e.currentTarget.style.boxShadow = "none"; }}
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2 tracking-wide" style={{ color: "#5a5248", fontFamily: "'Inter', sans-serif" }}>
                  {t("authUI.signUp.lastName")}
                </label>
                <input
                  type="text"
                  placeholder="Sharma"
                  autoComplete="family-name"
                  className="w-full px-4 py-3.5 rounded-xl text-base border outline-none transition-all"
                  style={{ background: "#faf9f6", border: "1px solid #d4c4b0", color: "#2c1a08", fontFamily: "'Inter', sans-serif" }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "#b8892a"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(184,137,42,0.1)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "#d4c4b0"; e.currentTarget.style.boxShadow = "none"; }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 tracking-wide" style={{ color: "#5a5248", fontFamily: "'Inter', sans-serif" }}>
                {t("authUI.signUp.emailAddress")}
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full px-4 py-3.5 rounded-xl text-base border outline-none transition-all"
                style={{ background: "#faf9f6", border: "1px solid #d4c4b0", color: "#2c1a08", fontFamily: "'Inter', sans-serif" }}
                onFocus={(e) => { e.currentTarget.style.borderColor = "#b8892a"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(184,137,42,0.1)"; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = "#d4c4b0"; e.currentTarget.style.boxShadow = "none"; }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 tracking-wide" style={{ color: "#5a5248", fontFamily: "'Inter', sans-serif" }}>
                {t("authUI.signUp.password")}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  aria-label={t("authUI.signUp.password")}
                  placeholder={t("authUI.signUp.minimumPassword")}
                  autoComplete="new-password"
                  className="w-full px-4 py-3.5 pr-12 rounded-xl text-base border outline-none transition-all"
                  style={{ background: "#faf9f6", border: "1px solid #d4c4b0", color: "#2c1a08", fontFamily: "'Inter', sans-serif" }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "#b8892a"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(184,137,42,0.1)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "#d4c4b0"; e.currentTarget.style.boxShadow = "none"; }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={t(showPassword ? "authUI.signUp.hidePassword" : "authUI.signUp.showPassword")}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                  style={{ color: "#9a8070" }}
                >
                  {showPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
                </button>
              </div>
            </div>
          </div>

          {/* Create Account button */}
          <button
            type="button"
            className="w-full py-3.5 mt-6 rounded-xl text-white text-base font-medium tracking-wide transition-all"
            style={{ background: "#b8892a", fontFamily: "'Inter', sans-serif", boxShadow: "0 4px 14px rgba(184,137,42,0.35)" }}
            onMouseOver={(e) => { e.currentTarget.style.background = "#9d7422"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(184,137,42,0.45)"; }}
            onMouseOut={(e) => { e.currentTarget.style.background = "#b8892a"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(184,137,42,0.35)"; }}
          >
            {t("authUI.signUp.createAccount")}
          </button>

          {/* Terms */}
          <p className="mt-4 text-center text-sm leading-relaxed" style={{ color: "#9a8070", fontFamily: "'Inter', sans-serif" }}>
            {t("authUI.signUp.termsIntro")}{" "}
            <span className="underline cursor-pointer" style={{ color: "#b8892a" }}>{t("authUI.signUp.terms")}</span>
            {" & "}
            <span className="underline cursor-pointer" style={{ color: "#b8892a" }}>{t("authUI.signUp.privacyPolicy")}</span>
          </p>

          {/* Footer */}
          <p className="mt-5 text-center text-base" style={{ color: "#7a6252", fontFamily: "'Inter', sans-serif" }}>
            {t("authUI.signUp.alreadyAccount")}{" "}
            <Link href="/sign-in">
              <span className="font-medium cursor-pointer" style={{ color: "#b8892a" }}>
                {t("authUI.signUp.signIn")}
              </span>
            </Link>
          </p>
        </div>
      </div>

      {/* Bottom attribution */}
      <div className="absolute bottom-6 left-0 right-0 text-center z-10">
        <p className="text-xs tracking-widest uppercase" style={{ color: "rgba(255,240,210,0.5)", fontFamily: "'Inter', sans-serif" }}>
          {t("authUI.signUp.attribution")}
        </p>
      </div>

    </div>
  );
}
