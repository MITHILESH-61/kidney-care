import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAuth } from "../../context/AuthContext";
import {
  FLASK_API_BASE_URL,
  REPORT_API_END_POINT,
} from "../../utils/constant";
import {
  Activity,
  ArrowRight,
  Loader2,
  User,
  Heart,
  Droplets,
  TestTube,
  Beaker,
  Zap,
  Ruler,
  Weight,
  FlaskConical,
  Microscope,
  Waves,
  CircleDot,
  Atom,
  BarChart2,
} from "lucide-react";

/* ================= NORMAL RANGES ================= */
const normalRanges = {
  systolic_bp: [90, 120],
  diastolic_bp: [60, 80],
  fasting_sugar: [70, 99],
  post_meal_sugar: [70, 140],
  hemoglobin: [13, 17],
  serum_urea: [15, 45],
  serum_creatinine: [0.6, 1.2],
  egfr: [90, 130],
  urine_albumin: [0, 30],
  sodium: [135, 145],
  potassium: [3.5, 5.1],
  chloride: [96, 106],
  calcium: [8.6, 10.2],
  phosphorus: [2.5, 4.5],
};

const isNormal = (key, value) => {
  if (!normalRanges[key]) return true;
  if (value === "" || value === null) return true;
  const [min, max] = normalRanges[key];
  return value >= min && value <= max;
};

const stageRiskMap = {
  Normal: "Low",
  "Stage 1": "Low",
  "Stage 2": "Moderate",
  "Stage 3": "High",
  "Stage 4": "Very High",
  "Stage 5": "Critical",
};

/* ── Styles ── */
const card = {
  background: "#ffffff",
  borderRadius: "16px",
  border: "1px solid #e5e7eb",
  padding: "24px",
  marginBottom: "16px",
  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
};

const sectionTitle = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  fontSize: "15px",
  fontWeight: 600,
  color: "#0B606D",
  marginBottom: "20px",
};

const iconBox = (color) => ({
  width: "26px",
  height: "26px",
  borderRadius: "7px",
  background: color + "18",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
});

/* ── Field component with icon on label ── */
const Field = ({
  label,
  name,
  placeholder,
  unit,
  hint,
  value,
  onChange,
  optional,
  icon,
  iconColor,
}) => (
  <div>
    {/* Label row with icon */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "6px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        {/* Small field icon */}
        {icon && (
          <span
            style={{
              color: iconColor || "#14b8a6",
              display: "flex",
              alignItems: "center",
            }}
          >
            {icon}
          </span>
        )}
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>
          {label}
          {optional && (
            <span
              style={{ fontSize: "10px", color: "#9ca3af", marginLeft: "4px" }}
            >
              Optional
            </span>
          )}
        </span>
      </div>
      {unit && (
        <span style={{ fontSize: "11px", color: "#9ca3af" }}>{unit}</span>
      )}
    </div>

    {/* Input */}
    <input
      name={name}
      type={name === "patient_name" ? "text" : "number"}
      min="0"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        width: "100%",
        padding: "10px 12px",
        borderRadius: "8px",
        border: "1px solid #e5e7eb",
        fontSize: "14px",
        color: "#111827",
        background: "#fff",
        outline: "none",
        boxSizing: "border-box",
        transition: "border-color 0.2s",
      }}
      onFocus={(e) => (e.target.style.borderColor = "#14b8a6")}
      onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
    />

    {/* Hint */}
    {hint && (
      <p
        style={{
          fontSize: "11px",
          color: "#9ca3af",
          marginTop: "4px",
          marginBottom: 0,
        }}
      >
        {hint}
      </p>
    )}
  </div>
);

export default function Prediction() {
  const navigate = useNavigate();
  const location = useLocation();
  const { token, logoutUser, getAuthHeaders } = useAuth();

  const isResultPage = location.pathname === "/result";
  const resultData = location.state?.result;
  const inputData = location.state?.input;

  const [loading, setLoading] = useState(false);

  /* ================= FORM STATE ================= */
  const [formData, setFormData] = useState({
    age: "",
    height: "",
    weight: "",
    systolic_bp: "",
    diastolic_bp: "",
    fasting_sugar: "",
    post_meal_sugar: "",
    hemoglobin: "",
    serum_urea: "",
    serum_creatinine: "",
    egfr: "",
    urine_albumin: "",
    sodium: "",
    potassium: "",
    chloride: "",
    calcium: "",
    phosphorus: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  /* ================= SAVE REPORT ================= */
  const saveReport = async (predictionResult, inputs) => {
    if (!token) {
      toast.error("Log in to save reports to your profile");
      return;
    }

    try {
      const bp = `${inputs.systolic_bp}/${inputs.diastolic_bp}`;
      const risk = stageRiskMap[predictionResult.ckd_stage] || "Unknown";

      const res = await fetch(`${REPORT_API_END_POINT}/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        credentials: "include",
        body: JSON.stringify({
          creatinine: Number(inputs.serum_creatinine) || 0,
          bp,
          sugar: Number(inputs.fasting_sugar) || 0,
          stage: predictionResult.ckd_stage,
          risk,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.status === 401) {
        toast.error(data.message || "Session expired. Please log in again.");
        await logoutUser({ skipApi: true });
        return;
      }

      if (data.success) toast.success("Report saved to your profile!");
      else toast.error(data.message || "Save failed");
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  /* ================= SUBMIT ================= */
  const submitForm = async () => {
    if (!formData.age || !formData.height || !formData.weight) {
      toast.error("Age, Height and Weight are mandatory");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${FLASK_API_BASE_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Prediction failed");
        return;
      }

      await saveReport(data, formData);
      navigate("/result", { state: { input: formData, result: data } });
    } catch (err) {
      toast.error("Flask server not reachable. Please start it first.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= KIDNEY HEALTH % ================= */
  const calculateKidneyHealth = () => {
    if (!resultData) return 0;
    if (resultData.ckd_prediction !== "CKD Detected") return 100;
    if (resultData.egfr_used && inputData.egfr)
      return Math.max(10, Math.min(100, Math.round(inputData.egfr)));
    switch (resultData.ckd_stage) {
      case "Stage 1":
        return 90;
      case "Stage 2":
        return 75;
      case "Stage 3":
        return 55;
      case "Stage 4":
        return 30;
      case "Stage 5":
        return 15;
      default:
        return 50;
    }
  };

  /* ================= RESULT PAGE ================= */
  if (isResultPage && resultData && inputData) {
    const isCKD = resultData.ckd_prediction === "CKD Detected";
    const kidneyHealth = calculateKidneyHealth();

    return (
      <div className="flex-1 pt-16 md:pt-20">
        <section className="section-padding gradient-hero-bg relative overflow-hidden">
          <div className="container-max relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
                CKD Risk Prediction
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed">
                Here are your kidney health assessment results.
              </p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </section>

        <div className="result-container">
          <button className="back-btn" onClick={() => navigate("/prediction")}>
            ← Back
          </button>

          <div className="summary-div">
            <div className={`summary-card ${isCKD ? "bad" : "ok"}`}>
              <p>CKD Detection</p>
              <h3>{resultData.ckd_prediction}</h3>
            </div>
            <div className="summary-card ok">
              <p>Kidney Health</p>
              <h3>{kidneyHealth}%</h3>
            </div>
            <div className={`summary-card ${isCKD ? "warn" : "ok"}`}>
              <p>CKD Stage</p>
              <h3>{isCKD ? resultData.ckd_stage : "Normal"}</h3>
            </div>
            <div className="summary-card warn">
              <p>BMI</p>
              <h3>{resultData.bmi_calculated}</h3>
            </div>
          </div>

          

          <div className="inputs-div">
            <h3>Entered Parameters</h3>
            <div className="input-grid">
              {Object.keys(inputData).map((key, i) => {
                const value = Number(inputData[key]);
                const normal = isNormal(key, value);
                return (
                  <div key={i} className="flip-input">
                    <div className="flip-input-inner">
                      <div className={`flip-front ${normal ? "ok" : "bad"}`}>
                        <strong>
                          {key
                            .replaceAll("_", " ")
                            .split(" ")
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() + word.slice(1),
                            )
                            .join(" ")}
                        </strong>

                        <p>{inputData[key] || "—"}</p>
                      </div>
                      <div className="flip-bback">
                        <strong>Normal Range</strong>
                        <p>
                          {normalRanges[key]
                            ? `${normalRanges[key][0]} – ${normalRanges[key][1]}`
                            : "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              marginTop: "30px",
              flexWrap: "wrap",
            }}
          >
            {isCKD && (
              <Button
                className=""
                variant="hero"
                onClick={() =>
                  navigate("/diet", {
                    state: {
                      stage: parseInt(
                        resultData.ckd_stage.replace("Stage ", ""),
                      ),
                      bmi: resultData.bmi_calculated,
                    },
                  })
                }
              >
                View Diet Plan
              </Button>
            )}
            <Button variant="destructive" onClick={() => navigate("/reports")}>
              View Reports
            </Button>
          </div>
        </div>
      </div>
    );
  }

  /* ================= INPUT PAGE ================= */
  return (
    <div className="flex-1 pt-16 md:pt-20">
      {/* ── HERO ── */}
      <section className="section-padding gradient-hero-bg relative overflow-hidden">
        <div className="container-max relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              CKD Risk Prediction
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              Enter your medical parameters below to assess your kidney health
              risk using our AI-powered prediction system.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>
      {/* ── FORM ── */}
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "32px 16px 60px",
        }}
      >
        {/* 1. Patient Information */}

        {/* 2. Demographic & Anthropometric */}
        <div style={card}>
          <div style={sectionTitle}>
            <div style={iconBox("#14b8a6")}>
              <Activity size={14} color="#14b8a6" />
            </div>
            Demographic &amp; Anthropometric
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
              gap: "16px",
            }}
          >
            <Field
              label="Age"
              name="age"
              placeholder="e.g., 45"
              unit="years"
              hint=" &#9888; Your age in years (integer)"
              icon={<Zap size={14} />}
              iconColor="#14b8a6"
              value={formData.age}
              onChange={handleChange}
            />
            <Field
              label="Height"
              name="height"
              placeholder="e.g., 168.0"
              unit="cm"
              hint="&#9888; Your height in centimetres (float)"
              icon={<Ruler size={14} />}
              iconColor="#14b8a6"
              value={formData.height}
              onChange={handleChange}
            />
            <Field
              label="Weight"
              name="weight"
              placeholder="e.g., 75.0"
              unit="kg"
              hint=" &#9888; Your weight in kilograms (float)"
              icon={<BarChart2 size={14} />}
              iconColor="#14b8a6"
              value={formData.weight}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* 3. Vital Signs */}
        <div style={card}>
          <div style={sectionTitle}>
            <div style={iconBox("#ef4444")}>
              <Heart size={14} color="#ef4444" />
            </div>
            Vital Signs
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
              gap: "16px",
            }}
          >
            <Field
              label="Systolic BP"
              name="systolic_bp"
              placeholder="e.g., 150"
              unit="mmHg"
              hint=" &#9888; Upper blood pressure reading (integer)"
              icon={<Heart size={14} />}
              iconColor="#ef4444"
              value={formData.systolic_bp}
              onChange={handleChange}
            />
            <Field
              label="Diastolic BP"
              name="diastolic_bp"
              placeholder="e.g., 95"
              unit="mmHg"
              hint=" &#9888; Lower blood pressure reading (integer)"
              icon={<Heart size={14} />}
              iconColor="#ef4444"
              value={formData.diastolic_bp}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* 4. Metabolic / Blood Parameters */}
        <div style={card}>
          <div style={sectionTitle}>
            <div style={iconBox("#f97316")}>
              <Droplets size={14} color="#f97316" />
            </div>
            Metabolic / Blood Parameters
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
              gap: "16px",
            }}
          >
            <Field
              label="Fasting Sugar"
              name="fasting_sugar"
              placeholder="e.g., 135.0"
              unit="mg/dL"
              hint=" &#9888; Fasting blood glucose level (float)"
              icon={<Droplets size={14} />}
              iconColor="#f97316"
              value={formData.fasting_sugar}
              onChange={handleChange}
            />
            <Field
              label="Post-Prandial Sugar"
              name="post_meal_sugar"
              placeholder="e.g., 180.0"
              unit="mg/dL"
              hint=" &#9888; Blood sugar 2 hours after eating (float)"
              icon={<Droplets size={14} />}
              iconColor="#f97316"
              value={formData.post_meal_sugar}
              onChange={handleChange}
            />
            <Field
              label="Hemoglobin"
              name="hemoglobin"
              placeholder="e.g., 12.4"
              unit="g/dL"
              hint=" &#9888; Blood hemoglobin concentration (float)"
              icon={<Activity size={14} />}
              iconColor="#f97316"
              value={formData.hemoglobin}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* 5. Serum & Kidney Function */}
        <div style={card}>
          <div style={sectionTitle}>
            <div style={iconBox("#14b8a6")}>
              <TestTube size={14} color="#14b8a6" />
            </div>
            Serum &amp; Kidney Function
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
              gap: "16px",
            }}
          >
            <Field
              label="Serum Urea"
              name="serum_urea"
              placeholder="e.g., 55.0"
              unit="mg/dL"
              hint=" &#9888; Blood urea nitrogen level (float)"
              icon={<FlaskConical size={14} />}
              iconColor="#14b8a6"
              value={formData.serum_urea}
              onChange={handleChange}
            />
            <Field
              label="Creatinine"
              name="serum_creatinine"
              placeholder="e.g., 2.2"
              unit="mg/dL"
              hint=" &#9888; Blood creatinine level (float)"
              icon={<FlaskConical size={14} />}
              iconColor="#14b8a6"
              value={formData.serum_creatinine}
              onChange={handleChange}
            />
            <Field
              label="eGFR"
              name="egfr"
              placeholder="e.g., 32.0 "
              unit="mL/min"
              hint=" &#9888; Estimated Glomerular Filtration Rate (float | null)"
              icon={<Zap size={14} />}
              iconColor="#14b8a6"
              optional
              value={formData.egfr}
              onChange={handleChange}
            />
            <Field
              label="Urine Albumin"
              name="urine_albumin"
              placeholder="e.g., 40.0"
              unit="mg/L"
              hint=" &#9888; Albumin level in urine (float)"
              icon={<Microscope size={14} />}
              iconColor="#14b8a6"
              value={formData.urine_albumin}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* 6. Electrolytes & Minerals */}
        <div style={card}>
          <div style={sectionTitle}>
            <div style={iconBox("#14b8a6")}>
              <Beaker size={14} color="#14b8a6" />
            </div>
            Electrolytes &amp; Minerals
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
              gap: "16px",
            }}
          >
            <Field
              label="Sodium"
              name="sodium"
              placeholder="e.g., 130.0"
              unit="mEq/L"
              hint=" &#9888; Blood sodium concentration (float)"
              icon={<Atom size={14} />}
              iconColor="#14b8a6"
              value={formData.sodium}
              onChange={handleChange}
            />
            <Field
              label="Potassium"
              name="potassium"
              placeholder="e.g., 5.3"
              unit="mEq/L"
              hint=" &#9888; Blood potassium concentration (float)"
              icon={<Atom size={14} />}
              iconColor="#14b8a6"
              value={formData.potassium}
              onChange={handleChange}
            />
            <Field
              label="Chloride"
              name="chloride"
              placeholder="e.g., 112.0"
              unit="mEq/L"
              hint=" &#9888; Blood chloride concentration (float)"
              icon={<Atom size={14} />}
              iconColor="#14b8a6"
              value={formData.chloride}
              onChange={handleChange}
            />
            <Field
              label="Calcium"
              name="calcium"
              placeholder="e.g., 8.4"
              unit="mg/dL"
              hint=" &#9888; Blood calcium concentration (float)"
              icon={<CircleDot size={14} />}
              iconColor="#14b8a6"
              value={formData.calcium}
              onChange={handleChange}
            />
            <Field
              label="Phosphorus"
              name="phosphorus"
              placeholder="e.g., 5.0"
              unit="mg/dL"
              hint=" &#9888; Blood phosphorus concentration (float)"
              icon={<CircleDot size={14} />}
              iconColor="#14b8a6"
              value={formData.phosphorus}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* ── SUBMIT BUTTON ── */}
        <div style={{ textAlign: "center", marginTop: "8px" }}>
          <Button
            className="predict-cta"
            onClick={submitForm}
            variant="hero"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Predict CKD Risk
                <ArrowRight className="ml-2" />
              </>
            )}
          </Button>

          <style>{`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to   { transform: rotate(360deg); }
            }
            @media (max-width: 640px) {
              .pred-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>

          <p style={{ fontSize: "12px", color: "#9ca3af", marginTop: "12px" }}>
            ⚕ This is a screening tool and not a substitute for professional
            medical diagnoses.
          </p>
        </div>
      </div>
    </div>
  );
}
