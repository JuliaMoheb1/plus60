import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { TaskSearchBar } from "../../components/search/TaskSearchBar";
import { TaskCard } from "../../components/tasks/TaskCard";
import { useLanguage } from "../../context/LanguageContext";

function SeniorDashboard() {
  const { t } = useLanguage();
  const [tasks, setTasks] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [applicationsSummary, setApplicationsSummary] = useState({ applied: 0, accepted: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async (params = {}) => {
    setLoading(true);
    setError("");
    try {
      const res = await axiosClient.get("/tasks", { params });
      setTasks(res.data || []);
    } catch {
      setError(t("common.noData"));
    } finally {
      setLoading(false);
    }
  };

  const loadRecommended = async () => {
    try {
      const res = await axiosClient.get("/tasks/recommended");
      setRecommended(res.data || []);
    } catch {
      // ignore
    }
  };

  const loadApplicationsSummary = async () => {
    try {
      const res = await axiosClient.get("/applications");
      const list = res.data || [];
      const applied = list.length;
      const accepted = list.filter((a) => a.status === "accepted").length;
      setApplicationsSummary({ applied, accepted });
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    fetchTasks();
    loadRecommended();
    loadApplicationsSummary();
  }, []);

  const handleApply = async (task) => {
    try {
      await axiosClient.post("/applications", { taskId: task._id });
      alert("Application sent.");
      loadApplicationsSummary();
    } catch (err) {
      alert(err.response?.data?.message || "Could not apply.");
    }
  };

  return (
    <DashboardLayout>
      <section className="space-y-6">
        <div className="page-header">
          <h2>{t("dash.senior.title")}</h2>
          <p>{t("dash.senior.sub")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="stat-card">
            <span style={{ fontSize: "16px", color: "var(--color-text-muted)", fontWeight: 500 }}>{t("stats.applied")}</span>
            <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--color-text)" }}>{applicationsSummary.applied}</span>
          </div>
          <div className="stat-card">
            <span style={{ fontSize: "16px", color: "var(--color-text-muted)", fontWeight: 500 }}>{t("stats.accepted")}</span>
            <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--color-secondary)" }}>{applicationsSummary.accepted}</span>
          </div>
        </div>

        <TaskSearchBar onSearch={fetchTasks} />

        <div>
          <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)", marginBottom: "16px" }}>{t("stats.recommended")}</h3>
          {recommended.length === 0 ? (
            <div className="alert-info">{t("stats.addSkills")}</div>
          ) : (
            <div className="grid gap-4">
              {recommended.map((task) => (
                <TaskCard key={task._id} task={task} onApply={handleApply} />
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)", marginBottom: "16px" }}>{t("stats.allJobs")}</h3>
          {loading && <div style={{ color: "var(--color-text-muted)", fontSize: "17px" }}>{t("common.loading")}</div>}
          {error && <div className="alert-error">{error}</div>}
          {!loading && !error && (
            <div className="grid gap-4">
              {tasks.length === 0
                ? <div className="alert-info">{t("stats.noJobs")}</div>
                : tasks.map((task) => <TaskCard key={task._id} task={task} onApply={handleApply} />)
              }
            </div>
          )}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default SeniorDashboard;
