import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { NotificationBell } from "../notifications/NotificationBell";

const IconSignOut = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const IconGlobe = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
  </svg>
);

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useLanguage();

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en");

  return (
    <header
      className="w-full sticky top-0 z-30"
      style={{
        backgroundColor: "var(--color-white)",
        borderBottom: "2px solid var(--color-border)",
        boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "12px 24px",
        }}
      >
        {/* ── Logo + Brand ── */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-white)",
              fontWeight: 800,
              fontSize: "19px",
              letterSpacing: "-0.5px",
              boxShadow: "0 3px 10px rgba(74,124,124,0.35)",
              flexShrink: 0,
              userSelect: "none",
              fontFamily: "'Roboto', sans-serif",
            }}
          >
            +60
          </div>
          <div>
            <div style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-accent)", letterSpacing: "-0.3px", lineHeight: 1.2 }}>
              +60 Platform
            </div>
            <div style={{ fontSize: "13px", color: "var(--color-text-muted)", fontWeight: 500, marginTop: "2px" }}>
              {t("auth.platform").split("·")[1]?.trim() || "Connecting Seniors with Opportunities"}
            </div>
          </div>
        </div>

        {/* ── Right side ── */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>

          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            title={t("lang.toggle")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "10px 16px",
              borderRadius: "var(--radius-sm)",
              border: "2px solid var(--color-border)",
              backgroundColor: "var(--color-card)",
              color: "var(--color-accent)",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
              transition: "var(--transition)",
              minHeight: "44px",
              whiteSpace: "nowrap",
              fontFamily: lang === "ar" ? "'Open Sans', sans-serif" : "inherit",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--color-accent)";
              e.currentTarget.style.color = "var(--color-white)";
              e.currentTarget.style.borderColor = "var(--color-accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--color-card)";
              e.currentTarget.style.color = "var(--color-accent)";
              e.currentTarget.style.borderColor = "var(--color-border)";
            }}
          >
            <IconGlobe />
            {t("lang.toggle")}
          </button>

          <NotificationBell />

          {user && (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {/* User info */}
              <div className="hidden sm:flex" style={{ flexDirection: "column", alignItems: "flex-end" }}>
                <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text)", lineHeight: 1.2 }}>
                  {user.name}
                </span>
                <span
                  className="badge badge-role"
                  style={{ marginTop: "3px", padding: "2px 10px", fontSize: "13px" }}
                >
                  {user.role}
                </span>
              </div>

              {/* Sign Out */}
              <button
                onClick={logout}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "11px 20px",
                  borderRadius: "var(--radius-sm)",
                  border: "2px solid var(--color-border)",
                  backgroundColor: "var(--color-white)",
                  color: "var(--color-text)",
                  fontSize: "15px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "var(--transition)",
                  minHeight: "46px",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#FFF5F5";
                  e.currentTarget.style.borderColor = "var(--color-danger)";
                  e.currentTarget.style.color = "var(--color-danger)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--color-white)";
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.color = "var(--color-text)";
                }}
              >
                <IconSignOut />
                <span className="hidden sm:inline">{t("nav.signOut")}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
