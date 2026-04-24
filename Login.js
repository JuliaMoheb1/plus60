import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

/* ── Icons ── */
const IconEmail = () => (
  <svg width="20" height="20" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
  </svg>
);
const IconLock = () => (
  <svg width="20" height="20" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);
const IconCheck = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);
const IconAlert = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);
const FeatureCheck = () => (
  <svg width="20" height="20" fill="none" stroke="var(--color-secondary)" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { t, lang } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const successMessage = location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axiosClient.post("/auth/login", { email, password });
      login(res.data);
      const role = res.data.user.role;
      if (role === "senior")   navigate("/senior-dashboard");
      else if (role === "employer") navigate("/employer-dashboard");
      else if (role === "sponsor")  navigate("/sponsor-dashboard");
      else if (role === "admin")    navigate("/admin-dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "var(--color-bg)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 16px",
      fontFamily: "'Open Sans', Roboto, system-ui, sans-serif",
    }}>
      {/* Outer wrapper – two columns on desktop */}
      <div style={{
        width: "100%",
        maxWidth: "960px",
        display: "flex",
        flexDirection: lang === "ar" ? "row-reverse" : "row",
        borderRadius: "var(--radius-xl)",
        overflow: "hidden",
        boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
        minHeight: "560px",
      }}
        className="login-split-wrap"
      >
        {/* ── LEFT HERO PANEL ── */}
        <div style={{
          flex: "1 1 44%",
          background: "linear-gradient(160deg, var(--color-accent) 0%, #2F6060 55%, var(--color-secondary) 100%)",
          padding: "52px 44px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "28px",
          color: "var(--color-white)",
        }}
          className="login-hero"
        >
          {/* Logo */}
          <div style={{
            width: "72px",
            height: "72px",
            borderRadius: "20px",
            backgroundColor: "rgba(255,255,255,0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 900,
            fontSize: "26px",
            letterSpacing: "-1px",
            fontFamily: "'Roboto', sans-serif",
            border: "2px solid rgba(255,255,255,0.30)",
          }}>
            +60
          </div>

          <div>
            <h1 style={{ color: "var(--color-white)", fontSize: "32px", fontWeight: 800, marginBottom: "14px", lineHeight: 1.25 }}>
              {t("login.heroTitle")}
            </h1>
            <p style={{ fontSize: "17px", lineHeight: 1.7, color: "rgba(255,255,255,0.88)", margin: 0 }}>
              {t("login.heroSubtitle")}
            </p>
          </div>

          {/* Feature bullets */}
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
            {[t("login.feat1"), t("login.feat2"), t("login.feat3")].map((feat, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "16px", color: "rgba(255,255,255,0.92)" }}>
                <FeatureCheck />
                {feat}
              </li>
            ))}
          </ul>

          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", marginTop: "auto", paddingTop: "12px" }}>
            {t("auth.platform")}
          </p>
        </div>

        {/* ── RIGHT FORM PANEL ── */}
        <div style={{
          flex: "1 1 56%",
          backgroundColor: "var(--color-white)",
          padding: "52px 48px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
          className="login-form-panel"
        >
          {/* Heading */}
          <div style={{ marginBottom: "32px" }}>
            <h2 style={{ color: "var(--color-accent)", fontSize: "28px", fontWeight: 700, marginBottom: "8px" }}>
              {t("auth.welcomeBack")}
            </h2>
            <p style={{ fontSize: "17px", color: "var(--color-text-muted)", margin: 0 }}>
              {t("auth.signInToContinue")}
            </p>
          </div>

          {/* Success banner */}
          {successMessage && (
            <div role="status" className="alert-success" style={{ marginBottom: "20px" }}>
              <IconCheck /> {successMessage}
            </div>
          )}

          {/* Error banner */}
          {error && (
            <div role="alert" className="alert-error" style={{ marginBottom: "20px" }}>
              <IconAlert /> {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Email */}
            <div>
              <label htmlFor="login-email" style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "8px" }}>
                {t("auth.email")}
              </label>
              <div className="input-icon-wrap">
                <span className="icon-slot"><IconEmail /></span>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "8px" }}>
                {t("auth.password")}
              </label>
              <div className="input-icon-wrap">
                <span className="icon-slot"><IconLock /></span>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", marginTop: "4px" }}>
              {loading ? t("auth.signingIn") : t("auth.signIn")}
            </button>
          </form>

          {/* Footer links */}
          <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "12px", textAlign: "center" }}>
            <Link to="/signup" style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-secondary)", textDecoration: "none" }}>
              ✦ {t("auth.createAccount")}
            </Link>
            <Link to="/forgot-password" style={{ fontSize: "16px", fontWeight: 500, color: "var(--color-text-muted)", textDecoration: "none" }}>
              {t("auth.forgotPassword")}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile-only responsive styles */}
      <style>{`
        @media (max-width: 700px) {
          .login-split-wrap { flex-direction: column !important; }
          .login-hero { padding: 32px 24px !important; }
          .login-form-panel { padding: 32px 24px !important; }
        }
      `}</style>
    </div>
  );
}

export default Login;
