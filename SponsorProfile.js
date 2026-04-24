import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { useLanguage } from "../../context/LanguageContext";

function SponsorProfile() {
  const { t } = useLanguage();
  const [name, setName] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosClient.get("/profile/me");
        const { user } = res.data || {};
        setName(user?.name || "");
      } catch {
        // ignore
      }
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.put("/profile/me", { name });
      alert("Profile updated.");
    } catch {
      alert("Could not update profile.");
    }
  };

  return (
    <DashboardLayout>
      <section className="space-y-4">
        <div className="page-header"><h2>{t("nav.sponsorProfile")}</h2></div>
        <form onSubmit={handleSubmit} className="card p-6" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div>
            <label style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "8px" }}>
              {t("profile.displayName")}
            </label>
            <input className="input-field" style={{ paddingLeft: "16px" }} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <button type="submit" className="btn-primary">{t("profile.saveProfile")}</button>
          </div>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default SponsorProfile;
