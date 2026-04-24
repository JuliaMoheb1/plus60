import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { TaskCard } from "../../components/tasks/TaskCard";
import { useLanguage } from "../../context/LanguageContext";

function EmployerDashboard() {
  const { t } = useLanguage();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [location, setLocation] = useState("");

  const loadTasks = async () => {
    try {
      const res = await axiosClient.get("/tasks");
      setTasks(res.data || []);
    } catch {
      // ignore
    }
  };

  useEffect(() => { loadTasks(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/tasks", {
        title,
        description,
        requiredSkills: requiredSkills.split(",").map((s) => s.trim()).filter(Boolean),
        location,
      });
      setTitle(""); setDescription(""); setRequiredSkills(""); setLocation("");
      loadTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Could not create task.");
    }
  };

  const fieldLabel = (text) => (
    <label style={{ display: "block", fontSize: "16px", fontWeight: 600, color: "var(--color-text)", marginBottom: "8px" }}>
      {text}
    </label>
  );

  return (
    <DashboardLayout>
      <section className="space-y-6">
        <div className="page-header">
          <h2>{t("dash.employer.title")}</h2>
          <p>{t("dash.employer.sub")}</p>
        </div>

        <div className="card p-6">
          <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)", marginBottom: "18px" }}>{t("emp.postJob")}</h3>
          <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              {fieldLabel(t("emp.title"))}
              <input required className="input-field" value={title} onChange={(e) => setTitle(e.target.value)} style={{ paddingLeft: "16px" }} />
            </div>
            <div>
              {fieldLabel(t("emp.description"))}
              <textarea required rows={3} className="input-field" value={description} onChange={(e) => setDescription(e.target.value)} style={{ paddingLeft: "16px", resize: "vertical" }} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                {fieldLabel(t("emp.skills"))}
                <input className="input-field" value={requiredSkills} onChange={(e) => setRequiredSkills(e.target.value)} style={{ paddingLeft: "16px" }} />
              </div>
              <div>
                {fieldLabel(t("emp.location"))}
                <input className="input-field" value={location} onChange={(e) => setLocation(e.target.value)} style={{ paddingLeft: "16px" }} />
              </div>
            </div>
            <div>
              <button type="submit" className="btn-primary">{t("common.postJob")}</button>
            </div>
          </form>
        </div>

        <div>
          <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)", marginBottom: "16px" }}>{t("stats.yourJobs")}</h3>
          {tasks.length === 0 ? (
            <div className="alert-info">{t("stats.noJobs")}</div>
          ) : (
            <div className="grid gap-4">
              {tasks.map((task) => <TaskCard key={task._id} task={task} />)}
            </div>
          )}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default EmployerDashboard;
