import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layout/DashboardLayout";
import axiosClient from "../../api/axiosClient";
import { useLanguage } from "../../context/LanguageContext";

function SponsorDashboard() {
  const { t } = useLanguage();
  const [offers, setOffers] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [discountPercentage, setDiscountPercentage] = useState(10);
  const [expirationDate, setExpirationDate] = useState("");

  const loadOffers = async () => {
    try {
      const res = await axiosClient.get("/offers");
      setOffers(res.data || []);
    } catch {
      // ignore
    }
  };

  useEffect(() => { loadOffers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/offers", { title, description, discountPercentage, expirationDate });
      setTitle(""); setDescription(""); setDiscountPercentage(10); setExpirationDate("");
      loadOffers();
    } catch (err) {
      alert(err.response?.data?.message || "Could not create offer.");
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
          <h2>{t("dash.sponsor.title")}</h2>
          <p>{t("dash.sponsor.sub")}</p>
        </div>

        <div className="card p-6">
          <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)", marginBottom: "18px" }}>{t("spon.addOffer")}</h3>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              {fieldLabel(t("spon.title"))}
              <input required className="input-field" value={title} onChange={(e) => setTitle(e.target.value)} style={{ paddingLeft: "16px" }} />
            </div>
            <div>
              {fieldLabel(t("spon.description"))}
              <textarea rows={3} className="input-field" value={description} onChange={(e) => setDescription(e.target.value)} style={{ paddingLeft: "16px", resize: "vertical" }} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                {fieldLabel(t("spon.discount"))}
                <input type="number" min={1} max={100} className="input-field"
                  value={discountPercentage} onChange={(e) => setDiscountPercentage(Number(e.target.value))}
                  style={{ paddingLeft: "16px" }}
                />
              </div>
              <div>
                {fieldLabel(t("spon.expiry"))}
                <input type="date" className="input-field" value={expirationDate}
                  onChange={(e) => setExpirationDate(e.target.value)} style={{ paddingLeft: "16px" }} />
              </div>
            </div>
            <div>
              <button type="submit" className="btn-primary">{t("common.saveOffer")}</button>
            </div>
          </form>
        </div>

        <div>
          <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-text)", marginBottom: "16px" }}>{t("spon.yourOffers")}</h3>
          {offers.length === 0 ? (
            <div className="alert-info">{t("spon.noOffers")}</div>
          ) : (
            <div className="grid gap-4">
              {offers.map((o) => (
                <div key={o._id} className="card p-6">
                  <h4 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text)" }}>{o.title}</h4>
                  <p style={{ fontSize: "16px", color: "var(--color-text)", marginTop: "8px" }}>{o.description}</p>
                  <p style={{ fontSize: "16px", color: "var(--color-text-muted)", marginTop: "8px" }}>
                    {o.discountPercentage}{t("spon.off")}{" "}
                    {o.expirationDate && new Date(o.expirationDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default SponsorDashboard;
