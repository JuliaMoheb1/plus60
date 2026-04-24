import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { useLanguage } from "../../context/LanguageContext";

const Field = ({ label, children }) => (
  <div>
    <label style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "8px" }}>
      {label}
    </label>
    {children}
  </div>
);

function EmployerProfile() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "", companyName: "", companyDescription: "",
    businessRegistrationNumber: "", city: "", workingHours: "",
    jobPreferences: "", preferredWorkingHours: "",
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosClient.get("/profile/me");
        const { user, profile } = res.data || {};
        setForm({
          name: user?.name || "",
          companyName: profile?.companyName || "",
          companyDescription: profile?.companyDescription || "",
          businessRegistrationNumber: profile?.businessRegistrationNumber || "",
          city: profile?.city || "",
          workingHours: profile?.workingHours || "",
          jobPreferences: profile?.jobPreferences || "",
          preferredWorkingHours: profile?.preferredWorkingHours || "",
        });
      } catch {
        // ignore
      }
    };
    load();
  }, []);

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.put("/profile/me", form);
      alert("Profile updated.");
    } catch {
      alert("Could not update profile.");
    }
  };

  const inputStyle = { paddingLeft: "16px" };

  return (
    <DashboardLayout>
      <section className="space-y-4">
        <div className="page-header"><h2>{t("nav.companyProfile")}</h2></div>
        <form onSubmit={handleSubmit} className="card p-6" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <Field label={t("profile.contactName")}>
            <input className="input-field" style={inputStyle} value={form.name} onChange={set("name")} />
          </Field>
          <Field label={t("profile.companyName")}>
            <input className="input-field" style={inputStyle} value={form.companyName} onChange={set("companyName")} />
          </Field>
          <Field label={t("profile.companyDesc")}>
            <textarea className="input-field" style={{ ...inputStyle, resize: "vertical" }} rows={3} value={form.companyDescription} onChange={set("companyDescription")} />
          </Field>
          <Field label={t("profile.businessReg")}>
            <input className="input-field" style={inputStyle} value={form.businessRegistrationNumber} onChange={set("businessRegistrationNumber")} />
          </Field>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label={t("profile.city")}>
              <input className="input-field" style={inputStyle} value={form.city} onChange={set("city")} />
            </Field>
            <Field label={t("profile.workingHours")}>
              <input className="input-field" style={inputStyle} value={form.workingHours} onChange={set("workingHours")} />
            </Field>
          </div>
          <Field label={t("profile.jobPrefs")}>
            <textarea className="input-field" style={{ ...inputStyle, resize: "vertical" }} rows={2} value={form.jobPreferences} onChange={set("jobPreferences")} />
          </Field>
          <Field label={t("profile.preferredHours")}>
            <input className="input-field" style={inputStyle} value={form.preferredWorkingHours} onChange={set("preferredWorkingHours")} />
          </Field>
          <div>
            <button type="submit" className="btn-primary">{t("profile.saveProfile")}</button>
          </div>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default EmployerProfile;
