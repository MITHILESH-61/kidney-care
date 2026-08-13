import { useEffect, useState } from "react";

export const HealthGauge = ({ healthPercentage = 60, riskPercentage = 80 }) => {
  const [animatedHealth, setAnimatedHealth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedHealth(healthPercentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [healthPercentage]);

  // Calculate the stroke dasharray for the gauge
  // Radius of 4cm ≈ 150px (using 75 in the 200x200 viewBox for proper scaling)
  const radius = 75;
  const circumference = 2 * Math.PI * radius;
  const healthStroke = (animatedHealth / 100) * circumference;
  const riskStroke = (riskPercentage / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Container sized to approximately 8cm diameter (4cm radius) ≈ 300px */}
      <div className="relative w-72 h-72">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="14"
          />
          {/* Risk portion (red) */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="hsl(var(--destructive))"
            strokeWidth="14"
            strokeDasharray={`${riskStroke} ${circumference}`}
            strokeDashoffset="0"
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
          {/* Health portion (green) */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="hsl(var(--secondary))"
            strokeWidth="14"
            strokeDasharray={`${healthStroke} ${circumference}`}
            strokeDashoffset={-riskStroke}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-sm text-destructive font-medium mb-1">
            {riskPercentage}% Risk
          </div>
          <div className="text-3xl font-bold text-secondary">
            {animatedHealth}% Healthy
          </div>
        </div>
      </div>
      
      {/* Title */}
      <div className="flex items-center gap-2 mt-4">
        <div className="w-2 h-2 rounded-full bg-primary" />
        <span className="text-sm font-medium text-muted-foreground">
          Glomerular Filtration Rate
        </span>
      </div>
    </div>
  );
};
