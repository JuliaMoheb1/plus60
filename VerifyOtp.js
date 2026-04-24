import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import { useLanguage } from "../../context/LanguageContext";

function VerifyOtp() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const initialEmail = location.state?.email || "";
  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const res = await axiosClient.post("/auth/verify-otp", { email, otpCode: otp });
      setMessage(res.data.message || "Verified successfully");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed");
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
              <h1 style={{ color: "var(--color-accent)", fontSize: "24px", fontWeight: 700, margin: "0 0 8px" }}>
                {t("otp.title")}
              </h1>
              <p style={{ fontSize: "16px", color: "var(--color-text-muted)", margin: 0 }}>
                {t("otp.subtitle")}
              </p>
            </div>

            {error && <div role="alert" className="alert-error" style={{ marginBottom: "18px" }}>{error}</div>}
            {message && <div role="status" className="alert-success" style={{ marginBottom: "18px" }}>{message}</div>}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div>
                <label htmlFor="otp-email" style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "8px" }}>
                  {t("auth.email")}
                </label>
                <input id="otp-email" type="email" required className="input-field"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  style={{ paddingLeft: "16px" }}
                />
              </div>
              <div>
                <label htmlFor="otp-code" style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "8px" }}>
                  {t("otp.code")}
                </label>
                <input id="otp-code" required className="input-field"
                  value={otp} onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  style={{ letterSpacing: "0.3em", textAlign: "center", paddingLeft: "16px", fontSize: "22px", fontWeight: 700 }}
                />
              </div>
              <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%" }}>
                {loading ? t("otp.verifying") : t("otp.verify")}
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

export default VerifyOtp;
