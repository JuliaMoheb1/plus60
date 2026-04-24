import React from "react";
import { useLanguage } from "../../context/LanguageContext";

/* ─────────────────────────────────────────────────────────
   Reusable SVG Icons
   ───────────────────────────────────────────────────────── */
export const IconEmail = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
  </svg>
);
export const IconLock = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);
export const IconUser = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
export const IconPhone = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
export const IconPin = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
export const IconBuilding = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);
export const IconAlert = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);
export const IconCheck = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

/* ─────────────────────────────────────────────────────────
   FormField – shared across all forms
   Props: id, label, type, value, onChange, icon, placeholder,
          required, inputStyle, multiline (textarea), rows,
          select (render as <select>), children
   ───────────────────────────────────────────────────────── */
export const FormField = ({
  id, label, type = "text",
  value, onChange,
  icon, placeholder, required,
  inputStyle = {},
  multiline = false,
  rows = 3,
  select = false,
  children,
}) => {
  const { isRTL } = useLanguage();
  const hasIcon = !!icon;

  const baseStyle = {
    width: "100%",
    border: "2px solid var(--color-border)",
    borderRadius: "var(--radius-sm)",
    padding: "14px 16px",
    paddingLeft:  hasIcon && !isRTL ? "46px" : "16px",
    paddingRight: hasIcon &&  isRTL ? "46px" : "16px",
    fontSize: "17px",
    color: "var(--color-text)",
    backgroundColor: "var(--color-white)",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    fontFamily: "inherit",
    lineHeight: 1.6,
    ...inputStyle,
  };

  const focusOn  = (e) => { e.target.style.borderColor = "var(--color-accent)"; e.target.style.boxShadow = "0 0 0 3px rgba(74,124,124,0.15)"; };
  const focusOff = (e) => { e.target.style.borderColor = "var(--color-border)"; e.target.style.boxShadow = "none"; };

  return (
    <div>
      {label && (
        <label htmlFor={id} style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-accent)", marginBottom: "8px" }}>
          {label}
        </label>
      )}
      <div style={{ position: "relative" }}>
        {icon && (
          <span style={{
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
            pointerEvents: "none",
            color: "#9CA3AF",
            ...(isRTL ? { right: "14px" } : { left: "14px" }),
          }}>
            {icon}
          </span>
        )}

        {select ? (
          <select id={id} value={value} onChange={onChange} required={required}
            style={{ ...baseStyle, appearance: "none", cursor: "pointer" }}
            onFocus={focusOn} onBlur={focusOff}
          >
            {children}
          </select>
        ) : multiline ? (
          <textarea id={id} value={value} onChange={onChange} rows={rows} placeholder={placeholder}
            style={{ ...baseStyle, resize: "vertical" }}
            onFocus={focusOn} onBlur={focusOff}
          />
        ) : (
          <input id={id} type={type} value={value} onChange={onChange}
            placeholder={placeholder} required={required}
            style={baseStyle} onFocus={focusOn} onBlur={focusOff}
          />
        )}
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────
   AuthCard – centered card wrapper for auth pages
   ───────────────────────────────────────────────────────── */
export const AuthCard = ({ children, maxWidth = "460px" }) => (
  <div style={{ minHeight: "100vh", backgroundColor: "var(--color-bg)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 16px", fontFamily: "'Open Sans', Roboto, system-ui, sans-serif" }}>
    <div style={{ width: "100%", maxWidth }}>
      {children}
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────
   Logo badge
   ───────────────────────────────────────────────────────── */
export const LogoBadge = ({ size = 64, fontSize = 22 }) => (
  <div style={{
    width: size, height: size,
    borderRadius: "18px",
    background: "linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary) 100%)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#FFFFFF", fontWeight: 800, fontSize,
    boxShadow: "0 4px 14px rgba(74,124,124,0.40)",
    flexShrink: 0, userSelect: "none",
    fontFamily: "'Roboto', sans-serif",
  }}>
    +60
  </div>
);
