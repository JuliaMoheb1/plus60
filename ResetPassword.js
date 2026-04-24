import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import { useLanguage } from "../../context/LanguageContext";

function ResetPassword() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const res = await axiosClient.post("/auth/reset-password", { email, resetCode: code, newPassword });
      setMessage(res.data.message || "Password has been reset");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg">
      <div style={{ width: "100%", maxWidth: "440px" }}>
        <div style={{
          backgroundColor: "var(--color-white)",
          borderRadius: "var(--radius-xl)",
          boxShadow: "var(--shadow-card)",
          overflow: "hidden",
        }}>
          <div style={{ height: "5px", background: "linear-gradient(90deg, var(--color-accent) 0%, var(--color-secondary) 100%)" }} />
          <div style={{ padding: "40px 40px 36px" }}>

            {/* Logo + heading */}
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <div style={{
                width: "60px", height: "60px", borderRadius: "16px",
                background: "linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary) 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--color-white)", fontWeight: 900, fontSize: "20px",
                boxShadow: "0 4px 14px rgba(74,124,124,0.35)", margin: "0 auto 16px",
                fontFamily: "'Roboto', sans-serif",
              }}>
                +60
              </div>
              <h1 style={{ color: "var(--color-accent)", fontSize: "24px", fontWeight: 700, margin: 0 }}>
                {t("reset.title")}
              </h1>
            </div>

            {error && <div role="alert" className="alert-error" style={{ marginBottom: "18px" }}>{error}</div>}
            {message && <div role="status" className="alert-success" style={{ marginBottom: "18px" }}>{message}</div>}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              {[
                { id: "rp-email",    label: t("auth.email"),           type: "email",    val: email,       set: setEmail },
                { id: "rp-code",     label: t("reset.resetCode"),      type: "text",     val: code,        set: setCode },
                { id: "rp-newpwd",   label: t("reset.newPassword"),    type: "password", val: newPassword,  set: setNewPassword },
              ].map(({ id, label, type, val, set }) => (
                <div key={id}>
                  <label htmlFor={id} style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "8px" }}>
                    {label}
                  </label>
                  <input id={id} type={type} required className="input-field"
                    value={val} onChange={(e) => set(e.target.value)}
                    style={{ paddingLeft: "16px" }}
                  />
                </div>
              ))}
              <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%" }}>
                {loading ? t("reset.submitting") : t("reset.submit")}
              </button>
            </form>

            <p style={{ marginTop: "22px", textAlign: "center", fontSize: "16px" }}>
              <Link to="/login" style={{ fontWeight: 600, color: "var(--color-accent)", textDecoration: "none" }}>
                ← {t("forgot.backToLogin")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
