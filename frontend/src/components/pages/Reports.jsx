import React, { useCallback, useEffect, useState } from "react";
import { Trash2, FileText, Loader2, Activity } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { REPORT_API_END_POINT } from "../../utils/constant";

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { token, logoutUser, getAuthHeaders } = useAuth();

  const handleUnauthorized = useCallback(async (message) => {
    toast.error(message || "Please log in again");
    await logoutUser({ skipApi: true });
    navigate("/login", { replace: true });
  }, [logoutUser, navigate]);

  /* ── FETCH REPORTS ── */
  const fetchReports = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${REPORT_API_END_POINT}/my-reports`, {
        headers: getAuthHeaders(),
        credentials: "include",
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 401) {
        await handleUnauthorized(data.message || "Session expired");
        return;
      }

      if (data.success) setReports(data.reports);
      else toast.error(data.message || "Failed to load reports");
    } catch {
      toast.error("Failed to load reports");
    } finally {
      setLoading(false);
    }
  }, [getAuthHeaders, handleUnauthorized, token]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  /* ── DELETE REPORT ── */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this report?")) return;
    try {
      const res = await fetch(`${REPORT_API_END_POINT}/delete/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
        credentials: "include",
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 401) {
        await handleUnauthorized(data.message || "Session expired");
        return;
      }

      if (data.success) {
        toast.success("Report deleted");
        setReports((prev) => prev.filter((r) => r._id !== id));
      } else {
        toast.error(data.message || "Delete failed");
      }
    } catch {
      toast.error("Delete failed");
    }
  };

  const getRiskStyle = (risk) => {
    switch (risk) {
      case "Critical":
      case "Very High":
        return { bg: "#fee2e2", color: "#b91c1c", dot: "#ef4444" };
      case "High":
        return { bg: "#ffedd5", color: "#c2410c", dot: "#f97316" };
      case "Moderate":
        return { bg: "#fef9c3", color: "#a16207", dot: "#eab308" };
      default:
        return { bg: "#dcfce7", color: "#15803d", dot: "#22c55e" };
    }
  };

  const getStageColor = (stage) => {
    switch (stage) {
      case "Stage 1": return "#22c55e";
      case "Stage 2": return "#eab308";
      case "Stage 3": return "#f97316";
      case "Stage 4": return "#ef4444";
      case "Stage 5": return "#b91c1c";
      default:        return "#22c55e";
    }
  };

  return (
    <div className="flex-1 pt-16 md:pt-20">

      {/* ── HERO ── */}
      <section className="section-padding gradient-hero-bg relative overflow-hidden">
        <div className="container-max relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Your CKD Health Reports
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              View and track your previous kidney health assessments and monitor
              how your health parameters change over time.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── CONTENT ── */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "40px 16px 60px",
        }}
      >
        {/* Summary bar */}
        {!loading && reports.length > 0 && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "28px",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <div>
              <h2 style={{ fontSize: "20px", fontWeight: 600, margin: 0 }}>
                All Reports
              </h2>
              <p style={{ fontSize: "13px", color: "#6b7280", margin: "4px 0 0" }}>
                {reports.length} report{reports.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "80px 0",
              gap: "14px",
            }}
          >
            <Loader2
              style={{
                width: "36px",
                height: "36px",
                color: "#3b82f6",
                animation: "spin 1s linear infinite",
              }}
            />
            <p style={{ color: "#6b7280", fontSize: "14px" }}>Loading your reports...</p>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {/* Empty state */}
        {!loading && reports.length === 0 && (
          <div
            style={{
              background: "#ffffff",
              borderRadius: "16px",
              padding: "60px 24px",
              textAlign: "center",
              border: "1px dashed #e5e7eb",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                background: "#f3f4f6",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <FileText size={28} color="#9ca3af" />
            </div>
            <p style={{ fontSize: "17px", fontWeight: 600, color: "#374151", margin: "0 0 6px" }}>
              No reports yet
            </p>
            <p style={{ fontSize: "14px", color: "#9ca3af", margin: 0 }}>
              Run a prediction to generate your first health report.
            </p>
          </div>
        )}

        {/* ── REPORTS GRID — 2 columns, scroll ── */}
        {!loading && reports.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "20px",
              maxHeight: "72vh",
              overflowY: "auto",
              paddingRight: "6px",
              scrollbarWidth: "thin",
              scrollbarColor: "#d1d5db transparent",
            }}
          >
            <style>{`
              div::-webkit-scrollbar { width: 6px; }
              div::-webkit-scrollbar-track { background: transparent; }
              div::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 99px; }
              @media (max-width: 640px) {
                .reports-grid { grid-template-columns: 1fr !important; }
              }
            `}</style>

            {reports.map((report) => {
              const risk = getRiskStyle(report.risk);
              const stageColor = getStageColor(report.stage);

              return (
                <div
                  key={report._id}
                  className="reports-grid"
                  style={{
                    background: "#ffffff",
                    borderRadius: "16px",
                    border: "1px solid #e5e7eb",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                    transition: "box-shadow 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.10)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.06)")
                  }
                >
                  {/* Card top color bar */}
                  <div style={{ height: "4px", background: stageColor }} />

                  {/* Card body */}
                  <div style={{ padding: "18px 20px", flex: 1 }}>

                    {/* Header row */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "16px",
                        flexWrap: "wrap",
                        gap: "8px",
                      }}
                    >
                      <div>
                        <p style={{ fontSize: "12px", color: "#9ca3af", margin: "0 0 2px" }}>
                          Report Date
                        </p>
                        <p style={{ fontSize: "15px", fontWeight: 600, color: "#111827", margin: 0 }}>
                          {new Date(report.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>

                      {/* Risk badge */}
                      <span
                        style={{
                          background: risk.bg,
                          color: risk.color,
                          fontSize: "12px",
                          fontWeight: 600,
                          padding: "4px 12px",
                          borderRadius: "999px",
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <span
                          style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: risk.dot,
                            display: "inline-block",
                          }}
                        />
                        {report.risk} Risk
                      </span>
                    </div>

                    {/* Stats grid */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "12px",
                      }}
                    >
                      {[
                        { label: "Creatinine", value: `${report.creatinine} mg/dL` },
                        { label: "Blood Pressure", value: report.bp },
                        { label: "Blood Sugar", value: `${report.sugar} mg/dL` },
                        { label: "CKD Stage", value: report.stage, color: stageColor },
                      ].map((item, i) => (
                        <div
                          key={i}
                          style={{
                            background: "#f9fafb",
                            borderRadius: "10px",
                            padding: "10px 12px",
                          }}
                        >
                          <p style={{ fontSize: "11px", color: "#9ca3af", margin: "0 0 3px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                            {item.label}
                          </p>
                          <p
                            style={{
                              fontSize: "14px",
                              fontWeight: 600,
                              margin: 0,
                              color: item.color || "#111827",
                            }}
                          >
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ── FOOTER with delete button ── */}
                  <div
                    style={{
                      padding: "12px 20px",
                      borderTop: "1px solid #f3f4f6",
                      display: "flex",
                      justifyContent: "flex-end",
                    }}
                  >
                    <button
                      onClick={() => handleDelete(report._id)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "7px 14px",
                        borderRadius: "8px",
                        border: "1px solid #fecaca",
                        background: "#fff",
                        color: "#ef4444",
                        fontSize: "13px",
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#fee2e2";
                        e.currentTarget.style.borderColor = "#ef4444";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#fff";
                        e.currentTarget.style.borderColor = "#fecaca";
                      }}
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
