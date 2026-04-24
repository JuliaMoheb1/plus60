import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { useLanguage } from "../../context/LanguageContext";

function MyApplications() {
  const { t } = useLanguage();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosClient.get("/applications");
        setApplications(res.data || []);
      } catch {
        // ignore
      }
    };
    load();
  }, []);

  const statusClass = { pending: "badge-pending", accepted: "badge-accepted", rejected: "badge-rejected" };

  return (
    <DashboardLayout>
      <section className="space-y-6">
        <div className="page-header">
          <h2>{t("apps.title")}</h2>
          <p>{t("apps.sub")}</p>
        </div>
        <div className="card" style={{ overflow: "hidden" }}>
          {applications.length === 0 ? (
            <div className="alert-info" style={{ margin: "24px" }}>{t("apps.empty")}</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {applications.map((a, idx) => (
                <div
                  key={a._id}
                  style={{
                    padding: "20px 24px",
                    borderBottom: idx < applications.length - 1 ? "1.5px solid var(--color-border)" : "none",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: "12px",
                    backgroundColor: "var(--color-white)",
                    transition: "background-color 0.15s ease",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--color-bg)"}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "var(--color-white)"}
                >
                  <div>
                    <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text)", marginBottom: "4px" }}>
                      {a.taskId?.title || "Task"}
                    </h3>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)" }}>
                      {t("apps.employer")}: {a.taskId?.employerId?.name || "Unknown"}
                    </p>
                  </div>
                  <span className={`badge ${statusClass[a.status] || "badge-pending"}`}>
                    {a.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default MyApplications;
