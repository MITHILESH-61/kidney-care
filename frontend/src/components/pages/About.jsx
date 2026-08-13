import { useState } from "react";

import {
  Activity,
  AlertTriangle,
  Brain,
  Droplets,
  Heart,
  Target,
  TrendingUp,
  Users,
  Zap,
  Pill,
  Stethoscope,
  ShieldAlert,
  Thermometer,
  CircleAlert,
  Waves,
} from "lucide-react";

const rootCauses = [
  {
    title: "Diabetes",
    icon: Droplets,
    description: "Diabetes is the leading cause of CKD. High blood sugar damages the tiny blood vessels in the kidneys (glomeruli), impairing their ability to filter waste. Over time, this leads to diabetic nephropathy, a progressive kidney disease.",
  },
  {
    title: "Hypertension",
    icon: Heart,
    description: "High blood pressure puts excessive force on kidney blood vessels, damaging the delicate filtering units. Uncontrolled hypertension is the second most common cause of kidney failure and accelerates CKD progression.",
  },
  {
    title: "Glomerulonephritis",
    icon: ShieldAlert,
    description: "This group of diseases causes inflammation of the glomeruli, the kidney's filtering units. It can be caused by infections, autoimmune diseases, or genetic conditions, leading to protein and blood leaking into urine.",
  },
  {
    title: "Polycystic Kidney Disease",
    icon: CircleAlert,
    description: "PKD is a genetic disorder where fluid-filled cysts grow in the kidneys, gradually replacing normal tissue. Over time, the cysts enlarge and reduce kidney function, eventually leading to kidney failure.",
  },
  {
    title: "Urinary Tract Obstruction",
    icon: Waves,
    description: "Conditions like kidney stones, tumors, or enlarged prostate can block urine flow, causing pressure build-up in the kidneys. Prolonged obstruction damages kidney tissue and can lead to chronic kidney disease.",
  },
  {
    title: "Medication Overuse",
    icon: Pill,
    description: "Long-term use of NSAIDs, certain antibiotics, and other nephrotoxic drugs can cause chronic interstitial nephritis, damaging the kidney tubules and interstitium, leading to progressive kidney failure.",
  },
];

const symptoms = [
  {
    title: "Fatigue & Weakness",
    icon: Thermometer,
    description: "Toxin build-up and anaemia from reduced erythropoietin cause constant tiredness and low energy levels.",
  },
  {
    title: "Swelling (Edema)",
    icon: Waves,
    description: "Fluid retention causes puffiness in the legs, ankles, feet, and around the eyes due to impaired kidney filtration.",
  },
  {
    title: "Changes in Urination",
    icon: Droplets,
    description: "Frequency changes, foamy or bubbly urine, blood in urine, or reduced output signal kidney dysfunction.",
  },
  {
    title: "Nausea & Appetite Loss",
    icon: Stethoscope,
    description: "Uraemia (waste build-up in blood) causes persistent nausea, vomiting, and metallic taste leading to weight loss.",
  },
  {
    title: "High Blood Pressure",
    icon: Heart,
    description: "Damaged kidneys cannot regulate fluid and sodium balance properly, leading to uncontrolled hypertension.",
  },
  {
    title: "Muscle Cramps",
    icon: Zap,
    description: "Electrolyte imbalances (calcium, phosphorus, potassium) from poor kidney function cause painful muscle cramps.",
  },
];

const ckdStages = [
  { stage: "Stage 1", gfr: "≥ 90", label: "Normal Function", color: "bg-gradient-to-br from-[#10B5BF] to-[#10B784]", description: "Kidney damage with normal or high GFR" },
  { stage: "Stage 2", gfr: "60–89", label: "Mild Decrease", color: "bg-green-400", description: "Mildly reduced kidney function" },
  { stage: "Stage 3a", gfr: "45–59", label: "Mild-Moderate", color: "bg-yellow-400", description: "Mild to moderate reduction" },
  { stage: "Stage 3b", gfr: "30–44", label: "Moderate-Severe", color: "bg-orange-400", description: "Moderate to severe reduction" },
  { stage: "Stage 4", gfr: "15–29", label: "Severe", color: "bg-orange-600", description: "Severe reduction in GFR" },
  { stage: "Stage 5", gfr: "< 15", label: "Kidney Failure", color: "bg-destructive", description: "End-stage requiring dialysis" },
];

const objectives = [
  { icon: Brain, title: "AI-Powered Prediction", description: "Utilize machine learning algorithms to analyze medical parameters and predict CKD risk with high accuracy." },
  { icon: Droplets, title: "Early Detection", description: "Enable early identification of kidney disease to facilitate timely medical intervention." },
  { icon: Target, title: "Personalized Recommendations", description: "Provide customized dietary plans based on individual health conditions and nutritional requirements." },
  { icon: TrendingUp, title: "Health Monitoring", description: "Help users track their kidney health metrics and understand their progress over time." },
];

const benefits = [
  { icon: Zap, title: "Quick & Easy", description: "Get instant results with just a few medical parameters. No complex procedures required." },
  { icon: Heart, title: "Preventive Care", description: "Early detection enables lifestyle changes that can slow or prevent kidney disease progression." },
  { icon: Users, title: "Accessible", description: "Available 24/7 from anywhere, making kidney health screening accessible to everyone." },
];

export const About = () => {
  const [zoomedSymptom, setZoomedSymptom] = useState(null);

  return (
    <>
     <div className="flex-1 pt-16 md:pt-20">
  
      {/* Hero */}
      <section className="section-padding gradient-hero-bg relative overflow-hidden">
        <div className="container-max relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary border border-primary/30 mb-6">
              <Activity className="w-4 h-4" />
              <span className="text-sm font-medium">About KidneyCare AI</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Understanding Chronic Kidney Disease
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              Learn about CKD, its causes, symptoms, and how our AI-powered prediction system is making kidney health accessible.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* What is CKD - Text left, Image right */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                What is <span className="gradient-text">Chronic Kidney Disease?</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Chronic Kidney Disease (CKD) is a long-term condition characterized by a gradual loss of kidney function over time.
                  The kidneys play a vital role in filtering waste products, excess fluids, and toxins from the blood, which are then
                  excreted through urine. When the kidneys are damaged, waste builds up in the body, leading to serious health complications.
                </p>
                <p>
                  CKD affects approximately 10% of the global population — roughly 800 million people worldwide. It is often called a
                  "silent disease" because symptoms usually don't appear until the disease has progressed to advanced stages.
                  The two leading causes are diabetes mellitus and hypertension, which together account for nearly two-thirds of all cases.
                </p>
                <p>
                  As CKD progresses through its five stages, the kidneys lose their ability to maintain electrolyte balance,
                  regulate blood pressure, produce erythropoietin (a hormone for red blood cell production), and activate
                  Vitamin D for bone health. In the final stage (Stage 5), patients require dialysis or a kidney transplant to survive.
                </p>
                <p>
                  Early detection through regular screening of blood creatinine, urine albumin, and estimated GFR (eGFR) can
                  significantly slow disease progression and improve quality of life. Lifestyle modifications including diet control,
                  exercise, and medication adherence are the cornerstone of CKD management.
                </p>
              </div>
            </div>
            <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
              <div className="glass-card p-8 shadow-hover relative overflow-hidden">
                <div className="w-full h-64 rounded-xl gradient-bg flex items-center justify-center mb-4">
                  <div className="text-center text-primary-foreground">
                    <Stethoscope className="w-16 h-16 mx-auto mb-3 animate-pulse-slow" />
                    <p className="text-lg font-bold">Healthy Kidneys</p>
                    <p className="text-sm opacity-80">Filter ~180L of blood daily</p>
                  </div>
                </div>
                <div className="glass-card p-4 border-l-4 border-[#10B5CB]">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-semibold mb-1">Early Detection is Crucial</h4>
                      <p className="text-sm text-muted-foreground">
                        When detected early, CKD can be managed effectively to slow progression and maintain quality of life.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What CKD Does - Image left, Text right */}
      <section className="section-padding bg-muted/50">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up order-2 lg:order-1">
              <div className="glass-card p-8 shadow-hover relative overflow-hidden">
                <div className="w-full h-64 rounded-xl bg-gradient-to-br from-destructive/20 to-orange-500/20 flex items-center justify-center mb-4">
                  <div className="text-center">
                    <ShieldAlert className="w-16 h-16 mx-auto mb-3 text-destructive animate-pulse-slow" />
                    <p className="text-lg font-bold text-foreground">Damaged Kidneys</p>
                    <p className="text-sm text-muted-foreground">Cannot filter waste properly</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-card p-3 text-center">
                    <p className="text-2xl font-bold gradient-text">800M+</p>
                    <p className="text-xs text-muted-foreground">People Affected</p>
                  </div>
                  <div className="glass-card p-3 text-center">
                    <p className="text-2xl font-bold gradient-text">10%</p>
                    <p className="text-xs text-muted-foreground">Global Population</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="animate-fade-up order-1 lg:order-2" style={{ animationDelay: "200ms" }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                How CKD <span className="gradient-text">Affects Your Body</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  When kidneys fail to function properly, waste products like urea and creatinine accumulate in the blood,
                  a condition known as uraemia. This toxic build-up affects virtually every organ system in the body.
                </p>
                <p>
                  The cardiovascular system is hit hardest — CKD patients have a 5-10x higher risk of heart disease.
                  Fluid overload leads to hypertension, while electrolyte imbalances (especially potassium and calcium)
                  can cause dangerous heart rhythm abnormalities.
                </p>
                <p>
                  Bone health deteriorates due to impaired vitamin D activation and phosphorus retention, leading to
                  renal osteodystrophy. Anaemia develops from reduced erythropoietin production, causing fatigue and weakness.
                </p>
                <p>
                  The immune system weakens, making patients susceptible to infections. Nutritional status declines due to
                  appetite loss, dietary restrictions, and protein wasting. Mental health is also affected with increased
                  rates of depression and cognitive impairment in advanced CKD.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Root Causes - 3D Flip Cards */}
      <section className="section-padding">
  <div className="container-max">
    
    {/* Header */}
    <div className="text-center mb-12 animate-fade-up">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Root <span className="gradient-text">Causes of CKD</span>
      </h2>
      <p className="text-muted-foreground max-w-2xl mx-auto">
        Hover over each card to learn more about the major causes of chronic kidney disease.
      </p>
    </div>

    {/* Cards Grid */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "24px",
      }}
    >
      {rootCauses.map((cause, index) => (
        <div
          key={cause.title}
          className="animate-fade-up"
          style={{
            animationDelay: `${index * 100}ms`,
            perspective: "1000px",
          }}
        >
          {/* Flip Card Container */}
          <div
            style={{
              height: "260px",
              position: "relative",
              transformStyle: "preserve-3d",
              transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "rotateY(180deg)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "rotateY(0deg)")
            }
          >
            {/* Front Face */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                borderRadius: "16px",
                background: "#ffffff",
                border: "1px solid #e5e7eb",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "28px 24px",
                transition: "box-shadow 0.3s",
              }}
            >
              {/* Icon Box */}
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, #0d9488, #14b8a6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                  boxShadow: "0 4px 14px rgba(20,184,166,0.3)",
                }}
              >
                <cause.icon
                  style={{ width: "30px", height: "30px", color: "#ffffff" }}
                />
              </div>

              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#111827",
                  margin: "0 0 8px",
                }}
              >
                {cause.title}
              </h3>

              <p
                style={{
                  fontSize: "12px",
                  color: "#9ca3af",
                  margin: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 1v5l3 3"
                    stroke="#9ca3af"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="6" cy="6" r="5"
                    stroke="#9ca3af"
                    strokeWidth="1"
                    fill="none"
                  />
                </svg>
                Hover to learn more
              </p>
            </div>

            {/* Back Face */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #0f2027, #0d3d3a)",
                border: "1px solid rgba(20,184,166,0.2)",
                boxShadow: "0 8px 32px rgba(20,184,166,0.15)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "28px 24px",
              }}
            >
              {/* Teal accent top line */}
              <div
                style={{
                  width: "40px",
                  height: "3px",
                  background: "linear-gradient(90deg, #0d9488, #2dd4bf)",
                  borderRadius: "999px",
                  marginBottom: "16px",
                }}
              />

              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#ffffff",
                  margin: "0 0 12px",
                }}
              >
                {cause.title}
              </h3>

              <p
                style={{
                  fontSize: "13px",
                  lineHeight: 1.75,
                  color: "rgba(255,255,255,0.8)",
                  margin: 0,
                }}
              >
                {cause.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Responsive styles */}
    <style>{`
      @media (max-width: 1024px) {
        .ckd-grid { grid-template-columns: repeat(2, 1fr) !important; }
      }
      @media (max-width: 600px) {
        .ckd-grid { grid-template-columns: 1fr !important; }
      }
    `}</style>

  </div>
</section>

      {/* Symptoms - Click to Zoom Cards */}
      <section className="section-padding bg-muted/50">
  <div className="container-max">

    {/* Header */}
    <div className="text-center mb-12 animate-fade-up">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Common <span className="gradient-text">Symptoms of CKD</span>
      </h2>
      <p className="text-muted-foreground max-w-2xl mx-auto">
        Click on any card to zoom in and learn more about the symptoms.
      </p>
    </div>

    {/* Cards Grid */}
    <div
      className="symptoms-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
      }}
    >
      {symptoms.map((symptom, index) => {
        const isZoomed = zoomedSymptom === index;

        return (
          <div
            key={symptom.title}
            className="animate-fade-up"
            style={{
              animationDelay: `${index * 100}ms`,
              position: "relative",
              zIndex: isZoomed ? 50 : 1,
            }}
            onClick={() =>
              setZoomedSymptom(isZoomed ? null : index)
            }
          >
            <div
              style={{
                background: "#ffffff",
                borderRadius: "16px",
                border: isZoomed
                  ? "2px solid #14b8a6"
                  : "1px solid #e5e7eb",
                boxShadow: isZoomed
                  ? "0 20px 60px rgba(20,184,166,0.2)"
                  : "0 2px 12px rgba(0,0,0,0.05)",
                padding: "28px 24px",
                cursor: "pointer",
                transform: isZoomed ? "scale(1.06)" : "scale(1)",
                transition:
                  "transform 0.35s cubic-bezier(0.4,0,0.2,1), box-shadow 0.35s, border-color 0.35s",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                if (!isZoomed) {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 30px rgba(0,0,0,0.10)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isZoomed) {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 12px rgba(0,0,0,0.05)";
                }
              }}
            >
              {/* Icon box */}
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "16px",
                  background: isZoomed
                    ? "linear-gradient(135deg, #0d9488, #14b8a6)"
                    : "#f3f4f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                  transform: isZoomed ? "scale(1.1)" : "scale(1)",
                  transition:
                    "background 0.35s, transform 0.35s",
                  boxShadow: isZoomed
                    ? "0 4px 16px rgba(20,184,166,0.35)"
                    : "none",
                }}
              >
                <symptom.icon
                  style={{
                    width: "30px",
                    height: "30px",
                    color: isZoomed ? "#ffffff" : "#14b8a6",
                    transition: "color 0.3s",
                  }}
                />
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: isZoomed ? "#0d9488" : "#111827",
                  margin: "0 0 10px",
                  transition: "color 0.3s",
                }}
              >
                {symptom.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: "13px",
                  color: "#6b7280",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                {symptom.description}
              </p>

              {/* Zoomed indicator */}
              {isZoomed && (
                <div
                  style={{
                    marginTop: "14px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "11px",
                    color: "#14b8a6",
                    fontWeight: 500,
                    background: "rgba(20,184,166,0.08)",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    border: "1px solid rgba(20,184,166,0.2)",
                  }}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path
                      d="M5 1v4l2.5 2.5"
                      stroke="#14b8a6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="5" cy="5" r="4"
                      stroke="#14b8a6"
                      strokeWidth="1"
                      fill="none"
                    />
                  </svg>
                  Click to close
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>

    {/* Responsive */}
    <style>{`
      .symptoms-grid {
        grid-template-columns: repeat(3, 1fr) !important;
      }
      @media (max-width: 1024px) {
        .symptoms-grid {
          grid-template-columns: repeat(2, 1fr) !important;
        }
      }
      @media (max-width: 600px) {
        .symptoms-grid {
          grid-template-columns: 1fr !important;
        }
      }
    `}</style>

  </div>
</section>
      {/* CKD Stages Timeline */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stages of <span className="gradient-text">Chronic Kidney Disease</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              CKD progresses through 5 stages based on the Glomerular Filtration Rate (GFR).
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Connector Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 gradient-bg rounded-full -translate-y-1/2 z-0" />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
              {ckdStages.map((stage, index) => (
                <div
                  key={stage.stage}
                  className="flex flex-col items-center animate-fade-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className={`w-14 h-14 rounded-full ${stage.color} flex items-center justify-center text-primary-foreground font-bold text-sm shadow-lg mb-3 transition-transform duration-300 hover:scale-125`}>
                    {stage.gfr}
                  </div>
                  <div className="glass-card p-3 text-center w-full shadow-hover">
                    <p className="font-bold text-sm">{stage.stage}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stage.label}</p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed hidden md:block">{stage.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            GFR = Glomerular Filtration Rate (mL/min/1.73m²)
          </p>
        </div>
      </section>

      {/* Project Objectives */}
      <section className="section-padding bg-muted/50">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Project <span className="gradient-text">Objectives</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered system is designed to address key challenges in kidney disease prediction and management.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {objectives.map((obj, index) => (
              <div key={index} className="glass-card p-6 hover-lift shadow-hover group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <obj.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{obj.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{obj.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Benefits of <span className="gradient-text">Our System</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="glass-card p-8 text-center hover-lift shadow-hover group">
                <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="section-padding bg-muted/50">
        <div className="container-max">
          <div className="glass-card p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  The Technology <span className="gradient-text">Behind It</span>
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Our prediction model is built using advanced machine learning algorithms trained on extensive medical datasets.
                  The system analyzes multiple health parameters to assess kidney function and predict CKD risk.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The dietary recommendation engine uses evidence-based nutritional guidelines to provide personalized meal plans.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { val: "ML", label: "Machine Learning" },
                  { val: "95%", label: "Accuracy" },
                  { val: "16+", label: "Parameters" },
                  { val: "Real", label: "Time Results" },
                ].map((item, i) => (
                  <div key={i} className="glass-card p-4 text-center shadow-hover">
                    <div className="text-2xl font-bold gradient-text mb-1">{item.val}</div>
                    <div className="text-xs text-muted-foreground">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      </div>
    </>
  );
};

export default About;
