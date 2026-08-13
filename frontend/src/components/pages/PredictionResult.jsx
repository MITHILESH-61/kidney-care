import React from "react";
import FlipCard from "../ui/FlipCard";
import RiskCircle from "../ui/RiskCircle";
import { Button } from "@/components/ui/button";

/* SAME ATTRIBUTES AS IMAGE */
const metricsConfig = [
  { key: "age", label: "Age", unit: "years", normal: "—" },
  { key: "height", label: "Height", unit: "cm", normal: "—" },
  { key: "weight", label: "Weight", unit: "kg", normal: "—" },

  { key: "systolicBP", label: "Systolic BP", unit: "mmHg", normal: "90 – 120" },
  { key: "diastolicBP", label: "Diastolic BP", unit: "mmHg", normal: "60 – 80" },

  { key: "fastingSugar", label: "Fasting Sugar", unit: "mg/dL", normal: "70 – 100" },
  { key: "postSugar", label: "Post-Prandial Sugar", unit: "mg/dL", normal: "< 140" },

  { key: "hemoglobin", label: "Hemoglobin", unit: "g/dL", normal: "12 – 17" },
  { key: "serumUrea", label: "Serum Urea", unit: "mg/dL", normal: "7 – 20" },
  { key: "creatinine", label: "Serum Creatinine", unit: "mg/dL", normal: "0.7 – 1.3" },

  { key: "eGFR", label: "eGFR", unit: "mL/min", normal: "≥ 90" },
  { key: "urineAlbumin", label: "Urine Albumin", unit: "mg/L", normal: "< 30" },

  { key: "sodium", label: "Sodium", unit: "mEq/L", normal: "136 – 145" },
  { key: "potassium", label: "Potassium", unit: "mEq/L", normal: "3.5 – 5.0" },
  { key: "chloride", label: "Chloride", unit: "mEq/L", normal: "98 – 106" },

  { key: "calcium", label: "Calcium", unit: "mg/dL", normal: "8.5 – 10.5" },
  { key: "phosphorus", label: "Phosphorus", unit: "mg/dL", normal: "2.5 – 4.5" },
];

/* VALUES AS SHOWN IN IMAGE (CHANGE HERE ONLY) */
const patientValues = {
  age: 10,
  height: 10,
  weight: 10,
  systolicBP: 10,
  diastolicBP: 10,
  fastingSugar: 10,
  postSugar: 10,
  hemoglobin: 10,
  serumUrea: 10,
  creatinine: 10,
  eGFR: 10,
  urineAlbumin: 10,
  sodium: 10,
  potassium: 10,
  chloride: 10,
  calcium: 10,
  phosphorus: 10,
};

const PredictionResult = () => {
  return (
    <div className="flex-1 pt-16 md:pt-20 bg-blue-50">
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* RISK SECTION */}
        <div className="bg-white rounded-2xl shadow p-8 flex flex-col items-center">
          <p className="text-red-500 text-sm">80% Risk</p>
          <RiskCircle percentage={60} />
          <p className="text-green-600 font-semibold mt-2">
            No CKD Detected
          </p>
        </div>

        {/* PARAMETERS */}
        <div>
          <h2 className="font-semibold mb-4">Your Health Parameters</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {metricsConfig.map((m) => (
              <FlipCard
                key={m.key}
                label={m.label}
                value={patientValues[m.key]}
                unit={m.unit}
                normal={m.normal}
              />
            ))}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-center gap-4">
          <Button>Download Report</Button>
          <Button variant="outline">New Assessment</Button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default PredictionResult;