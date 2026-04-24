import React, { useEffect, useMemo, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { TaskCard } from "../../components/tasks/TaskCard";
import { useLanguage } from "../../context/LanguageContext";

function MyTasks() {
  const { t } = useLanguage();
  const [tasks, setTasks] = useState([]);

  const load = async () => {
    try {
      const res = await axiosClient.get("/tasks/my");
      setTasks(res.data || []);
    } catch {
      // ignore
    }
  };

  useEffect(() => { load(); }, []);

  const grouped = useMemo(() => ({
    in_progress: tasks.filter((t) => t.status === "in_progress"),
    completed: tasks.filter((t) => t.status === "completed"),
  }), [tasks]);

  const completeTask = async (taskId) => {
    try {
      await axiosClient.put(`/tasks/${taskId}/complete`);
      await load();
      alert("Task marked as completed.");
    } catch (err) {
      alert(err.response?.data?.message || "Could not complete task.");
    }
  };

  return (
    <DashboardLayout>
      <section className="space-y-6">
        <div className="page-header">
          <h2>{t("tasks.title")}</h2>
          <p>{t("tasks.sub")}</p>
        </div>

        <div>
          <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)", marginBottom: "14px" }}>{t("tasks.inProgress")}</h3>
          {grouped.in_progress.length === 0 ? (
            <div className="alert-info">{t("tasks.noProgress")}</div>
          ) : (
            <div className="grid gap-4">
              {grouped.in_progress.map((task) => (
                <div key={task._id} className="card p-6">
                  <TaskCard task={task} />
                  <div style={{ paddingTop: "16px", marginTop: "16px", borderTop: "1.5px solid var(--color-border)" }}>
                    <button onClick={() => completeTask(task._id)} className="btn-primary">
                      {t("common.markDone")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)", marginBottom: "14px" }}>{t("tasks.completed")}</h3>
          {grouped.completed.length === 0 ? (
            <div className="alert-info">{t("tasks.noDone")}</div>
          ) : (
            <div className="grid gap-4">
              {grouped.completed.map((task) => <TaskCard key={task._id} task={task} />)}
            </div>
          )}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default MyTasks;
