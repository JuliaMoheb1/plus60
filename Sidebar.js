import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

/* ── Icons ── */
const IconHome = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
const IconBriefcase = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const IconUsers = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);
const IconGift = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
  </svg>
);
const IconUser = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const IconShield = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);
const IconChart = () => (
  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const navItemsByRole = (t) => ({
  senior: [
    { to: "/senior-dashboard",    labelKey: "nav.dashboard",       Icon: IconHome },
    { to: "/senior/applications", labelKey: "nav.myApplications",  Icon: IconBriefcase },
    { to: "/senior/tasks",        labelKey: "nav.myTasks",         Icon: IconBriefcase },
    { to: "/senior/discounts",    labelKey: "nav.discounts",       Icon: IconGift },
    { to: "/senior/profile",      labelKey: "nav.myProfile",       Icon: IconUser },
  ],
  employer: [
    { to: "/employer-dashboard",  labelKey: "nav.dashboard",       Icon: IconHome },
    { to: "/employer/applicants", labelKey: "nav.applicants",      Icon: IconUsers },
    { to: "/employer/profile",    labelKey: "nav.companyProfile",  Icon: IconBriefcase },
  ],
  sponsor: [
    { to: "/sponsor-dashboard",   labelKey: "nav.dashboard",       Icon: IconHome },
    { to: "/sponsor/profile",     labelKey: "nav.sponsorProfile",  Icon: IconUser },
  ],
  admin: [
    { to: "/admin-dashboard",     labelKey: "nav.dashboard",       Icon: IconChart },
    { to: "/admin/profile",       labelKey: "nav.adminProfile",    Icon: IconShield },
  ],
});

export const Sidebar = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();

  const roleItems = user ? navItemsByRole(t)[user.role] || [] : [];

  return (
    <aside
      className="sidebar-desktop flex-shrink-0"
      style={{
        width: "264px",
        minHeight: "calc(100vh - 78px)",
        backgroundColor: "var(--color-white)",
        borderRight: "1.5px solid var(--color-border)",
        boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
        padding: "20px 12px",
      }}
    >
      {/* Section label */}
      <p style={{
        fontSize: "12px",
        fontWeight: 700,
        letterSpacing: "0.09em",
        color: "var(--color-text-muted)",
        textTransform: "uppercase",
        marginBottom: "10px",
        paddingLeft: "14px",
        paddingRight: "14px",
      }}>
        {t("nav.navigation")}
      </p>

      <nav aria-label="Main navigation">
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
          {roleItems.map((item) => {
            const active = location.pathname === item.to;
            const Icon = item.Icon;
            return (
              <li key={item.to}>
                <Link to={item.to} aria-current={active ? "page" : undefined} style={{ textDecoration: "none" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "13px 16px",
                      borderRadius: "var(--radius-md)",
                      fontSize: "16px",
                      fontWeight: active ? 700 : 600,
                      cursor: "pointer",
                      transition: "background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease",
                      backgroundColor: active ? "var(--color-accent)" : "transparent",
                      color: active ? "var(--color-white)" : "var(--color-text)",
                      boxShadow: active ? "0 3px 10px rgba(74,124,124,0.28)" : "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = "var(--color-card)";
                        e.currentTarget.style.color = "var(--color-accent)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = "var(--color-text)";
                      }
                    }}
                  >
                    {/* Icon wrapper */}
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "38px",
                        height: "38px",
                        borderRadius: "10px",
                        flexShrink: 0,
                        backgroundColor: active ? "rgba(255,255,255,0.18)" : "var(--color-card)",
                        color: active ? "var(--color-white)" : "var(--color-accent)",
                        transition: "background-color 0.18s ease",
                      }}
                    >
                      <Icon />
                    </span>

                    <span style={{ flex: 1, lineHeight: 1.3 }}>{t(item.labelKey)}</span>

                    {/* Active indicator dot */}
                    {active && (
                      <span
                        aria-hidden="true"
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          backgroundColor: "rgba(255,255,255,0.8)",
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};
