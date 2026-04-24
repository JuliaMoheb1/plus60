import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { useLanguage } from "../../context/LanguageContext";

function AdminDashboard() {
  const { t } = useLanguage();
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState(null);

  const loadData = async () => {
    try {
      const [usersRes, reportsRes] = await Promise.all([
        axiosClient.get("/admin/users"),
        axiosClient.get("/admin/reports"),
      ]);
      setUsers(usersRes.data || []);
      setReports(reportsRes.data || null);
    } catch {
      // ignore
    }
  };

  useEffect(() => { loadData(); }, []);

  const toggleVerify = async (user) => {
    try {
      await axiosClient.put("/admin/verify-user", { userId: user._id, verified: !user.verified });
      loadData();
    } catch {
      alert("Could not update verification.");
    }
  };

  const deleteUser = async (user) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await axiosClient.delete(`/admin/user/${user._id}`);
      loadData();
    } catch {
      alert("Could not delete user.");
    }
  };

  const thStyle = {
    textAlign: "left",
    padding: "14px 18px",
    fontSize: "15px",
    fontWeight: 700,
    color: "var(--color-text-muted)",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    backgroundColor: "var(--color-card)",
    borderBottom: "1.5px solid var(--color-border)",
  };
  const tdStyle = { padding: "14px 18px", fontSize: "16px", color: "var(--color-text)", verticalAlign: "middle" };

  return (
    <DashboardLayout>
      <section className="space-y-6">
        <div className="page-header">
          <h2>{t("dash.admin.title")}</h2>
          <p>{t("dash.admin.sub")}</p>
        </div>

        {reports && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { key: "admin.totalUsers", val: reports.totalUsers },
              { key: "admin.totalTasks", val: reports.totalTasks },
              { key: "admin.totalOffers", val: reports.totalOffers },
            ].map(({ key, val }) => (
              <div key={key} className="stat-card">
                <span style={{ fontSize: "15px", color: "var(--color-text-muted)", fontWeight: 500 }}>{t(key)}</span>
                <span style={{ fontSize: "36px", fontWeight: 800, color: "var(--color-text)" }}>{val}</span>
              </div>
            ))}
          </div>
        )}

        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ padding: "18px 20px", borderBottom: "1.5px solid var(--color-border)" }}>
            <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)" }}>{t("admin.users")}</h3>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {[t("admin.name"), t("admin.email"), t("admin.role"), t("admin.verified"), t("admin.actions")].map((h) => (
                    <th key={h} style={thStyle}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((u, idx) => (
                  <tr key={u._id} style={{ backgroundColor: idx % 2 === 0 ? "var(--color-white)" : "var(--color-bg)" }}>
                    <td style={tdStyle}><strong>{u.name}</strong></td>
                    <td style={{ ...tdStyle, color: "var(--color-text-muted)" }}>{u.email}</td>
                    <td style={tdStyle}><span className="badge badge-role">{u.role}</span></td>
                    <td style={tdStyle}>
                      <span className={`badge ${u.verified ? "badge-accepted" : "badge-pending"}`}>
                        {u.verified ? t("admin.yes") : t("admin.no")}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        <button onClick={() => toggleVerify(u)} className="btn-primary"
                          style={{ padding: "8px 16px", minHeight: "36px", fontSize: "14px" }}>
                          {u.verified ? t("common.unverify") : t("common.verify")}
                        </button>
                        <button onClick={() => deleteUser(u)} className="btn-danger"
                          style={{ padding: "8px 16px", minHeight: "36px", fontSize: "14px" }}>
                          {t("common.delete")}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default AdminDashboard;
