import React from "react";

const statusColor = {
  Normal: "bg-green-100 text-green-600",
  High: "bg-red-100 text-red-600",
  Low: "bg-yellow-100 text-yellow-700",
};

function getStatus(value, normal) {
  if (normal === "—") return "Normal";

  if (normal.includes("–")) {
    const [min, max] = normal.split("–").map(Number);
    if (value < min) return "Low";
    if (value > max) return "High";
  }

  if (normal.includes("<")) {
    const max = Number(normal.replace("<", ""));
    if (value >= max) return "High";
  }

  if (normal.includes("≥")) {
    const min = Number(normal.replace("≥", ""));
    if (value < min) return "Low";
  }

  return "Normal";
}

const FlipCard = ({ label, value, unit, normal }) => {
  const status = getStatus(value, normal);

  return (
    <div className="group perspective">
      <div className="relative h-36 w-full transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">

        {/* FRONT */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-xl shadow p-4 flex flex-col items-center justify-center">
          <p className="text-xs text-gray-500">{label}</p>
          <p className="text-lg font-bold">
            {value} <span className="text-xs">{unit}</span>
          </p>
          <span
            className={`mt-2 px-3 py-1 text-xs font-semibold rounded-full ${statusColor[status]}`}
          >
            {status}
          </span>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-teal-500 text-white rounded-xl shadow p-4 flex flex-col items-center justify-center">
          <p className="text-xs opacity-80">Normal Range</p>
          <p className="text-sm font-bold mt-1">{normal}</p>
        </div>

      </div>
    </div>
  );
};

export default FlipCard;