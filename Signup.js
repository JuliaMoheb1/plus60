import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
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
const IconUser = () => (
  <svg width="20" height="20" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
const IconPhone = () => (
  <svg width="20" height="20" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const IconPin = () => (
  <svg width="20" height="20" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const IconBuilding = () => (
  <svg width="20" height="20" fill="none" stroke="#9CA3AF" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);
const IconAlert = () => (
  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

/* ── Reusable field components ── */
const Label = ({ htmlFor, children }) => (
  <label htmlFor={htmlFor} style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "8px" }}>
    {children}
  </label>
);

const InputField = ({ id, label, type = "text", value, onChange, icon, placeholder, required }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <div className="input-icon-wrap">
      {icon && <span className="icon-slot">{icon}</span>}
      <input
        id={id} type={type} required={required}
        value={value} onChange={onChange} placeholder={placeholder}
        className="input-field"
        style={icon ? {} : { paddingLeft: "16px" }}
      />
    </div>
  </div>
);

const TextareaField = ({ id, label, value, onChange, rows = 3, placeholder }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <textarea
      id={id} value={value} onChange={onChange} rows={rows} placeholder={placeholder}
      className="input-field"
      style={{ resize: "vertical", lineHeight: 1.6, height: "auto", paddingLeft: "16px" }}
    />
  </div>
);

const SelectField = ({ id, label, value, onChange, children }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <select
      id={id} value={value} onChange={onChange}
      className="input-field"
      style={{ paddingLeft: "16px", appearance: "none", cursor: "pointer" }}
    >
      {children}
    </select>
  </div>
);

const SectionHeading = ({ children }) => (
  <p className="section-heading">{children}</p>
);

function Signup() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [role, setRole] = useState("senior");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [age, setAge] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState("");
  const [pastExperience, setPastExperience] = useState("");
  const [preferredWorkType, setPreferredWorkType] = useState("Any");
  const [healthProblems, setHealthProblems] = useState("");
  const [certificatesOfExperience, setCertificatesOfExperience] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyDescription, setCompanyDescription] = useState("");
  const [businessRegistrationNumber, setBusinessRegistrationNumber] = useState("");
  const [city, setCity] = useState("");
  const [workingHours, setWorkingHours] = useState("");
  const [jobPreferences, setJobPreferences] = useState("");
  const [preferredWorkingHours, setPreferredWorkingHours] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const roles = [
    { value: "senior",   emoji: "👤", labelKey: "role.senior",   descKey: "role.senior.desc" },
    { value: "employer", emoji: "🏢", labelKey: "role.employer",  descKey: "role.employer.desc" },
    { value: "sponsor",  emoji: "🎁", labelKey: "role.sponsor",   descKey: "role.sponsor.desc" },
    { value: "admin",    emoji: "🛡️", labelKey: "role.admin",    descKey: "role.admin.desc" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        name: role === "admin" ? username : name,
        email, password, role,
        ...(role === "admin" ? { nationalId } : {}),
        ...(role === "senior"
          ? { firstName, lastName, phoneNumber, age: age ? Number(age) : undefined, nationalId, location, skills, pastExperience, preferredWorkType, healthProblems, certificatesOfExperience }
          : {}),
        ...(role === "employer"
          ? { companyName, companyDescription, businessRegistrationNumber, city, workingHours, jobPreferences, preferredWorkingHours }
          : {}),
      };
      const res = await axiosClient.post("/auth/register", payload);
      if (res.data?.skipOtp) {
        navigate("/login", { state: { message: "Admin account created. You can log in now." } });
      } else {
        navigate("/verify-otp", { state: { email } });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const currentRole = roles.find((r) => r.value === role);

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "var(--color-bg)",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      padding: "32px 16px 48px",
      fontFamily: "'Open Sans', Roboto, system-ui, sans-serif",
    }}>
      <div style={{ width: "100%", maxWidth: "600px" }}>

        {/* Header accent bar + card */}
        <div style={{ backgroundColor: "var(--color-white)", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-card)", overflow: "hidden" }}>

          {/* Top gradient bar */}
          <div style={{ height: "5px", background: "linear-gradient(90deg, var(--color-accent) 0%, var(--color-secondary) 100%)" }} />

          <div style={{ padding: "40px 44px 44px" }}>

            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <div style={{
                width: "64px", height: "64px", borderRadius: "18px",
                background: "linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary) 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--color-white)", fontWeight: 900, fontSize: "22px",
                boxShadow: "0 4px 14px rgba(74,124,124,0.35)", margin: "0 auto 18px",
                fontFamily: "'Roboto', sans-serif",
              }}>
                +60
              </div>
              <h1 style={{ color: "var(--color-accent)", fontSize: "26px", fontWeight: 700, margin: "0 0 8px" }}>
                {t("signup.createAccount")}
              </h1>
              <p style={{ fontSize: "17px", color: "var(--color-text-muted)", margin: 0 }}>
                {t("signup.joinToday")}
              </p>
            </div>

            {/* Error */}
            {error && (
              <div role="alert" className="alert-error" style={{ marginBottom: "24px" }}>
                <IconAlert /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "22px" }}>

              {/* Role selector */}
              <div>
                <p style={{ fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "12px" }}>
                  {t("signup.iAm")}
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  {roles.map((r) => {
                    const active = role === r.value;
                    return (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() => setRole(r.value)}
                        style={{
                          display: "flex", flexDirection: "column", alignItems: "center",
                          justifyContent: "center", gap: "4px", padding: "14px 10px",
                          borderRadius: "var(--radius-md)",
                          border: active ? `2.5px solid var(--color-accent)` : `2px solid var(--color-border)`,
                          backgroundColor: active ? "var(--color-card)" : "var(--color-bg)",
                          color: active ? "var(--color-accent)" : "var(--color-text)",
                          fontWeight: active ? 700 : 600, fontSize: "16px",
                          cursor: "pointer", transition: "var(--transition)",
                          boxShadow: active ? "0 2px 8px rgba(74,124,124,0.18)" : "none",
                        }}
                      >
                        <span style={{ fontSize: "24px" }}>{r.emoji}</span>
                        <span>{t(r.labelKey)}</span>
                        <span style={{ fontSize: "12px", fontWeight: 500, color: active ? "var(--color-accent)" : "var(--color-text-muted)", textAlign: "center", lineHeight: 1.3 }}>
                          {t(r.descKey)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Account info header */}
              <SectionHeading>{t("signup.accountInfo")}</SectionHeading>

              {/* Name / Username */}
              {role !== "admin" && (
                <InputField id="su-name" label={t("signup.fullName")} required value={name}
                  onChange={(e) => setName(e.target.value)} icon={<IconUser />} placeholder="Your full name" />
              )}
              {role === "admin" && (
                <>
                  <InputField id="su-username" label={t("signup.username")} required value={username}
                    onChange={(e) => setUsername(e.target.value)} icon={<IconUser />} placeholder="Admin display name" />
                  <InputField id="su-natid-admin" label={t("signup.nationalId")} required value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)} placeholder="National identification number" />
                </>
              )}

              <InputField id="su-email" label={t("auth.email")} type="email" required value={email}
                onChange={(e) => setEmail(e.target.value)} icon={<IconEmail />} placeholder="you@example.com" />
              <InputField id="su-password" label={t("auth.password")} type="password" required value={password}
                onChange={(e) => setPassword(e.target.value)} icon={<IconLock />} placeholder="Choose a strong password" />

              {/* Senior extra fields */}
              {role === "senior" && (
                <>
                  <SectionHeading>{t("signup.personalDetails")}</SectionHeading>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <InputField id="su-fn" label={t("signup.firstName")} required value={firstName}
                      onChange={(e) => setFirstName(e.target.value)} icon={<IconUser />} placeholder="First" />
                    <InputField id="su-ln" label={t("signup.lastName")} required value={lastName}
                      onChange={(e) => setLastName(e.target.value)} placeholder="Last" />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <InputField id="su-phone" label={t("signup.phoneNumber")} required value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)} icon={<IconPhone />} placeholder="+1 000 000 0000" />
                    <InputField id="su-age" label={t("signup.age")} type="number" required value={age}
                      onChange={(e) => setAge(e.target.value)} placeholder="e.g. 65" />
                  </div>
                  <InputField id="su-natid" label={t("signup.nationalId")} required value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)} placeholder="National ID number" />
                  <InputField id="su-loc" label={t("signup.location")} required value={location}
                    onChange={(e) => setLocation(e.target.value)} icon={<IconPin />} placeholder="City, Country" />

                  <SectionHeading>{t("signup.workPrefs")}</SectionHeading>

                  <InputField id="su-skills" label={t("signup.skills")} value={skills}
                    onChange={(e) => setSkills(e.target.value)} placeholder="e.g. Teaching, Cooking, Driving" />
                  <TextareaField id="su-exp" label={t("signup.pastExperience")} rows={3} value={pastExperience}
                    onChange={(e) => setPastExperience(e.target.value)} placeholder="Briefly describe your work history…" />

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <SelectField id="su-worktype" label={t("signup.workType")} value={preferredWorkType}
                      onChange={(e) => setPreferredWorkType(e.target.value)}>
                      <option value="Any">Any</option>
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                    </SelectField>
                    <InputField id="su-health" label={t("signup.health")} value={healthProblems}
                      onChange={(e) => setHealthProblems(e.target.value)} placeholder="Optional" />
                  </div>
                  <TextareaField id="su-certs" label={t("signup.certificates")} rows={2} value={certificatesOfExperience}
                    onChange={(e) => setCertificatesOfExperience(e.target.value)} placeholder="List any certificates…" />
                </>
              )}

              {/* Employer extra fields */}
              {role === "employer" && (
                <>
                  <SectionHeading>{t("signup.companyInfo")}</SectionHeading>

                  <InputField id="su-cname" label={t("signup.companyName")} required value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)} icon={<IconBuilding />} placeholder="Your company name" />
                  <TextareaField id="su-cdesc" label={t("signup.companyDesc")} rows={3} value={companyDescription}
                    onChange={(e) => setCompanyDescription(e.target.value)} placeholder="What does your company do?" />
                  <InputField id="su-bregno" label={t("signup.businessReg")} required value={businessRegistrationNumber}
                    onChange={(e) => setBusinessRegistrationNumber(e.target.value)} placeholder="Registration number" />

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <InputField id="su-city" label={t("signup.city")} required value={city}
                      onChange={(e) => setCity(e.target.value)} icon={<IconPin />} placeholder="City" />
                    <InputField id="su-wh" label={t("signup.workingHours")} required value={workingHours}
                      onChange={(e) => setWorkingHours(e.target.value)} placeholder="e.g. 9am – 5pm" />
                  </div>

                  <SectionHeading>{t("signup.jobPrefs")}</SectionHeading>
                  <TextareaField id="su-jpref" label={t("signup.jobPreferences")} rows={2} value={jobPreferences}
                    onChange={(e) => setJobPreferences(e.target.value)} placeholder="Describe the type of roles you offer…" />
                  <InputField id="su-pwh" label={t("signup.preferredHours")} value={preferredWorkingHours}
                    onChange={(e) => setPreferredWorkingHours(e.target.value)} placeholder="e.g. Flexible, mornings" />
                </>
              )}

              {/* Submit */}
              <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", marginTop: "4px" }}>
                {loading ? t("signup.creatingAccount") : `${t("signup.signUpAs")} ${t(currentRole?.labelKey)}`}
              </button>
            </form>

            {/* Footer link */}
            <p style={{ marginTop: "24px", textAlign: "center", fontSize: "17px", color: "var(--color-text-muted)" }}>
              {t("auth.alreadyHave")}{" "}
              <Link to="/login" style={{ fontWeight: 700, color: "var(--color-secondary)", textDecoration: "none" }}>
                {t("auth.login")}
              </Link>
            </p>
          </div>
        </div>

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", color: "var(--color-text-muted)" }}>
          {t("auth.platform")}
        </p>
      </div>
    </div>
  );
}

export default Signup;
