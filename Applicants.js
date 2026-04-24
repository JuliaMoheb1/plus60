import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { useLanguage } from "../../context/LanguageContext";

function Applicants() {
  const { t } = useLanguage();
  const [tasks, setTasks] = useState([]);
  const [selectedTaskId, setSelectedTaskId] = useState("");
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const res = await axiosClient.get("/tasks");
        setTasks(res.data || []);
      } catch {
        // ignore
      }
    };
    loadTasks();
  }, []);

  useEffect(() => {
    const loadApplications = async () => {
      if (!selectedTaskId) return;
      try {
        const res = await axiosClient.get("/applications", { params: { taskId: selectedTaskId } });
        setApplications(res.data || []);
      } catch {
        // ignore
      }
    };
    loadApplications();
  }, [selectedTaskId]);

  const updateStatus = async (id, status) => {
    try {
      await axiosClient.put(`/applications/${id}`, { status });
      if (selectedTaskId) {
        const res = await axiosClient.get("/applications", { params: { taskId: selectedTaskId } });
        setApplications(res.data || []);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Could not update application.");
    }
  };

  return (
    <DashboardLayout>
      <section className="space-y-6">
        <div className="page-header">
          <h2>{t("applicants.title")}</h2>
          <p>{t("applicants.sub")}</p>
        </div>
        <div className="card p-6">
          <label style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "10px" }}>
            {t("applicants.select")}
          </label>
          <select
            className="input-field"
            style={{ maxWidth: "400px", paddingLeft: "16px" }}
            value={selectedTaskId}
            onChange={(e) => setSelectedTaskId(e.target.value)}
          >
            <option value="">{t("applicants.choose")}</option>
            {tasks.map((task) => (
              <option key={task._id} value={task._id}>{task.title}</option>
            ))}
          </select>

          {selectedTaskId && (
            <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {applications.length === 0 ? (
                <div className="alert-info">{t("applicants.none")}</div>
              ) : (
                applications.map((a) => (
                  <div
                    key={a._id}
                    style={{
                      padding: "18px 20px",
                      borderRadius: "var(--radius-md)",
                      border: "1.5px solid var(--color-border)",
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      backgroundColor: "var(--color-bg)",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text)" }}>
                        {a.seniorId?.name || "Senior"}
                      </div>
                      <span className={`badge ${a.status === "accepted" ? "badge-accepted" : a.status === "rejected" ? "badge-rejected" : "badge-pending"}`} style={{ marginTop: "6px" }}>
                        {a.status}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <button onClick={() => updateStatus(a._id, "accepted")} className="btn-primary"
                        style={{ padding: "10px 20px", minHeight: "42px", fontSize: "15px" }}>
                        {t("common.accept")}
                      </button>
                      <button onClick={() => updateStatus(a._id, "rejected")} className="btn-danger"
                        style={{ padding: "10px 20px", minHeight: "42px", fontSize: "15px" }}>
                        {t("common.reject")}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default Applicants;
