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

function SeniorProfile() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "", firstName: "", lastName: "", phoneNumber: "",
    age: "", nationalId: "", location: "", skills: "",
    pastExperience: "", preferredWorkType: "Any", healthProblems: "", certificatesOfExperience: "",
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosClient.get("/profile/me");
        const { user, profile } = res.data || {};
        setForm((prev) => ({
          ...prev,
          name: user?.name || "",
          firstName: profile?.firstName || "",
          lastName: profile?.lastName || "",
          phoneNumber: profile?.phoneNumber || "",
          age: profile?.age || "",
          nationalId: profile?.nationalId || "",
          location: profile?.location || "",
          skills: (profile?.skills || []).join(", "),
          pastExperience: profile?.pastExperience || "",
          preferredWorkType: profile?.preferredWorkType || "Any",
          healthProblems: profile?.healthProblems || "",
          certificatesOfExperience: profile?.certificatesOfExperience || "",
        }));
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
      await axiosClient.put("/profile/me", {
        name: form.name, firstName: form.firstName, lastName: form.lastName,
        phoneNumber: form.phoneNumber, age: form.age ? Number(form.age) : undefined,
        nationalId: form.nationalId, location: form.location, skills: form.skills,
        pastExperience: form.pastExperience, preferredWorkType: form.preferredWorkType,
        healthProblems: form.healthProblems, certificatesOfExperience: form.certificatesOfExperience,
      });
      alert("Profile updated.");
    } catch {
      alert("Could not update profile.");
    }
  };

  const inputClass = "input-field";
  const inputStyle = { paddingLeft: "16px" };

  return (
    <DashboardLayout>
      <section className="space-y-4">
        <div className="page-header"><h2>{t("nav.myProfile")}</h2></div>
        <form onSubmit={handleSubmit} className="card p-6" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <Field label={t("profile.displayName")}>
            <input className={inputClass} style={inputStyle} value={form.name} onChange={set("name")} />
          </Field>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label={t("profile.firstName")}>
              <input className={inputClass} style={inputStyle} value={form.firstName} onChange={set("firstName")} />
            </Field>
            <Field label={t("profile.lastName")}>
              <input className={inputClass} style={inputStyle} value={form.lastName} onChange={set("lastName")} />
            </Field>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label={t("profile.phone")}>
              <input className={inputClass} style={inputStyle} value={form.phoneNumber} onChange={set("phoneNumber")} />
            </Field>
            <Field label={t("profile.age")}>
              <input type="number" className={inputClass} style={inputStyle} value={form.age} onChange={set("age")} />
            </Field>
          </div>
          <Field label={t("profile.nationalId")}>
            <input className={inputClass} style={inputStyle} value={form.nationalId} onChange={set("nationalId")} />
          </Field>
          <Field label={t("profile.location")}>
            <input className={inputClass} style={inputStyle} value={form.location} onChange={set("location")} />
          </Field>
          <Field label={t("profile.skills")}>
            <input className={inputClass} style={inputStyle} value={form.skills} onChange={set("skills")} />
          </Field>
          <Field label={t("profile.pastExp")}>
            <textarea className={inputClass} style={{ ...inputStyle, resize: "vertical" }} rows={3} value={form.pastExperience} onChange={set("pastExperience")} />
          </Field>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label={t("profile.workType")}>
              <select className={inputClass} style={inputStyle} value={form.preferredWorkType} onChange={set("preferredWorkType")}>
                <option value="Any">Any</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
              </select>
            </Field>
            <Field label={t("profile.health")}>
              <input className={inputClass} style={inputStyle} value={form.healthProblems} onChange={set("healthProblems")} />
            </Field>
          </div>
          <Field label={t("profile.certs")}>
            <textarea className={inputClass} style={{ ...inputStyle, resize: "vertical" }} rows={2} value={form.certificatesOfExperience} onChange={set("certificatesOfExperience")} />
          </Field>
          <div>
            <button type="submit" className="btn-primary">{t("profile.saveProfile")}</button>
          </div>
        </form>
      </section>
    </DashboardLayout>
  );
}

export default SeniorProfile;
