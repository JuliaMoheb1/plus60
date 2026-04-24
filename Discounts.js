import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { useLanguage } from "../../context/LanguageContext";

function Discounts() {
  const { t } = useLanguage();
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosClient.get("/offers");
        setOffers(res.data || []);
      } catch {
        // ignore
      }
    };
    load();
  }, []);

  return (
    <DashboardLayout>
      <section className="space-y-6">
        <div className="page-header">
          <h2>{t("discounts.title")}</h2>
          <p>{t("discounts.sub")}</p>
        </div>
        {offers.length === 0 ? (
          <div className="alert-info">{t("discounts.empty")}</div>
        ) : (
          <div className="grid gap-4">
            {offers.map((o) => (
              <div key={o._id} className="card p-6">
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "16px" }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)", marginBottom: "6px" }}>{o.title}</h3>
                    <p style={{ fontSize: "16px", color: "var(--color-text)", marginBottom: "8px" }}>{o.description}</p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)" }}>
                      {t("discounts.sponsor")}: {o.sponsorId?.name || "Sponsor"} · {t("discounts.expires")}:{" "}
                      {o.expirationDate && new Date(o.expirationDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div style={{
                    background: "linear-gradient(135deg, var(--color-secondary) 0%, var(--color-accent) 100%)",
                    color: "var(--color-white)",
                    borderRadius: "var(--radius-md)",
                    padding: "12px 20px",
                    fontWeight: 800,
                    fontSize: "22px",
                    textAlign: "center",
                    minWidth: "90px",
                    flexShrink: 0,
                  }}>
                    {o.discountPercentage}%<br />
                    <span style={{ fontSize: "13px", fontWeight: 700, opacity: 0.85 }}>{t("discounts.off")}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}

export default Discounts;
