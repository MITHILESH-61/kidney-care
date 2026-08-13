import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Leaf, AlertTriangle, XCircle, MessageCircle, X, Send,
  Droplets, Activity, UtensilsCrossed, Moon, Heart, Dumbbell,
  ArrowLeft, Zap, Apple, Salad, Wheat, FlaskConical, Fish,
} from "lucide-react";
import {Button} from "@/components/ui/button";
import { FLASK_API_BASE_URL } from "../../utils/constant";

// ── Section icon map ──────────────────────────────────────────────
const SECTION_ICONS = {
  Fruits: Apple,
  Vegetables: Salad,
  Grains: Wheat,
  "Oils & Fats": FlaskConical,
  Proteins: Fish,
  Dairy: UtensilsCrossed,
  "High Potassium": Zap,
  "High Sodium": Droplets,
};

const CATEGORIES = [
  { key: "go_green", label: "Go Green",   icon: Leaf,          color: "#0d9488" },
  { key: "be_limit", label: "Make Limit", icon: AlertTriangle, color: "#d97706" },
  { key: "avoid",    label: "Avoid",      icon: XCircle,       color: "#dc2626" },
];

const LIFESTYLE_TIPS = [
  { icon: Droplets,  title: "Manage Fluid Intake",    desc: "Monitor daily fluid consumption per your doctor's recommendations." },
  { icon: Dumbbell,  title: "Regular Exercise",       desc: "30 minutes of moderate activity like walking or swimming daily." },
  { icon: Moon,      title: "Quality Sleep",          desc: "7–8 hours of sleep to support kidney function." },
  { icon: Heart,     title: "Control Blood Pressure", desc: "Keep BP in check through diet, exercise, and medication." },
];

const MEAL_TIPS = [
  "Cook meals from scratch to control sodium and phosphorus intake",
  "Use herbs and spices instead of salt for flavoring",
  "Read nutrition labels carefully for sodium and phosphorus content",
  "Prepare meals in batches for kidney-friendly options",
  "Consult a renal dietitian for personalized meal planning",
];

export default function Diet() {
  const location = useLocation();
  const navigate = useNavigate();

  const stage = location.state?.stage;
  const bmi   = location.state?.bmi;

  const [chatOpen,       setChatOpen]       = useState(false);
  const [messages,       setMessages]       = useState([]);
  const [inputMessage,   setInputMessage]   = useState("");
  const [dietData,       setDietData]       = useState(null);
  const [activeCategory, setActiveCategory] = useState("go_green");
  const [loading,        setLoading]        = useState(true);
  const [error,          setError]          = useState(null);
  const missingPredictionData = !stage || !bmi;

  // ── API handlers (unchanged) ──────────────────────────────────
  const handleSend = async () => {
    if (!inputMessage.trim()) return;
    const userMessage = { sender: "user", text: inputMessage };
    setMessages((prev) => [...prev, userMessage]);
    try {
      const res  = await fetch(`${FLASK_API_BASE_URL}/chat_food`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: inputMessage, stage, bmi }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply || "No response available." }]);
    } catch {
      setMessages((prev) => [...prev, { sender: "bot", text: "Server error. Try again." }]);
    }
    setInputMessage("");
  };

  useEffect(() => {
    if (missingPredictionData) return;

    let isMounted = true;

    const fetchDiet = async () => {
      try {
        const res  = await fetch(`${FLASK_API_BASE_URL}/generate_diet`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stage, bmi }),
        });
        const data = await res.json();
        if (!isMounted) return;
        setDietData(data);
        setLoading(false);
      } catch {
        if (!isMounted) return;
        setError("Failed to generate diet plan.");
        setLoading(false);
      }
    };

    fetchDiet();

    return () => {
      isMounted = false;
    };
  }, [stage, bmi, missingPredictionData]);

  // ── Loading / Error ───────────────────────────────────────────
  const visibleError = missingPredictionData
    ? "Stage or BMI missing. Please predict again."
    : error;

  if (visibleError)
    return (
      <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <XCircle size={40} color="#dc2626" style={{ margin: "0 auto 10px" }} />
          <p style={{ color: "#dc2626", fontSize: 14 }}>{visibleError}</p>
        </div>
      </div>
    );

  if (loading)
    return (
      <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 44, height: 44, border: "3px solid #0d9488", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 12px" }} />
          <p style={{ color: "#64748b", fontSize: 14 }}>Generating your diet plan…</p>
        </div>
      </div>
    );

  if (!dietData) return null;

  const activeCat = CATEGORIES.find((c) => c.key === activeCategory);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "'Inter','Segoe UI',sans-serif" }} className="flex-1 pt-16 md:pt-20">
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>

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
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "44px 16px 80px" }}>

        {/* ── CATEGORY TABS ── */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 44 }}>
          <div style={{
            display: "inline-flex", gap: 4, padding: 5,
            background: "#fff", borderRadius: 999,
            boxShadow: "0 1px 4px rgba(0,0,0,0.08),0 0 0 1px rgba(0,0,0,0.05)",
          }}>
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  style={{
                    display: "flex", alignItems: "center", gap: 7,
                    padding: "8px 22px", borderRadius: 999, border: "none", cursor: "pointer",
                    fontSize: 13, fontWeight: 600, transition: "all 0.2s",
                    background: isActive ? cat.color : "transparent",
                    color: isActive ? "#fff" : "#64748b",
                    boxShadow: isActive ? `0 2px 10px ${cat.color}50` : "none",
                  }}
                >
                  <Icon size={14} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── CATEGORY HEADING ── */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 800, color: activeCat.color, margin: "0 0 6px" }}>
            {activeCategory === "go_green" ? "Go Green"
              : activeCategory === "be_limit" ? "Make Limit"
              : "Avoid"}
          </h2>
          <p style={{ color: "#64748b", fontSize: 14 }}>
            {activeCategory === "go_green" ? "Kidney-friendly foods you can enjoy freely"
              : activeCategory === "be_limit" ? "Monitor portion size carefully"
              : "Avoid to protect kidney function"}
          </p>
        </div>

        {/* ── FOOD SECTIONS ── */}
        {dietData && activeCategory && dietData[activeCategory] &&
          Object.keys(dietData[activeCategory]).map((section) =>
            dietData[activeCategory][section].length > 0 ? (
              <div key={section} style={{ marginBottom: 40 }}>

                {/* Section header */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  {(() => {
                    const SIcon = SECTION_ICONS[section] ?? Leaf;
                    return (
                      <div style={{
                        width: 32, height: 32, borderRadius: 8,
                        background: `${activeCat.color}18`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <SIcon size={16} style={{ color: activeCat.color }} />
                      </div>
                    );
                  })()}
                  <h3 style={{ fontWeight: 700, fontSize: 17, color: "#1e293b", margin: 0 }}>{section}</h3>
                </div>

                {/* Cards */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
                  gap: 12,
                }}>
                  {dietData[activeCategory][section].map((item, i) => (
                    <div
                      key={i}
                      style={{
                        background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12,
                        padding: "14px 14px 12px", transition: "all 0.2s",
                        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = `${activeCat.color}70`;
                        e.currentTarget.style.transform   = "translateY(-2px)";
                        e.currentTarget.style.boxShadow   = `0 6px 18px ${activeCat.color}20`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#e2e8f0";
                        e.currentTarget.style.transform   = "translateY(0)";
                        e.currentTarget.style.boxShadow   = "0 1px 3px rgba(0,0,0,0.04)";
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 10 }}>
                        <div style={{
                          width: 26, height: 26, borderRadius: 6, flexShrink: 0,
                          background: `${activeCat.color}15`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <Leaf size={13} style={{ color: activeCat.color }} />
                        </div>
                        <span style={{ fontWeight: 600, fontSize: 13, color: "#1e293b", lineHeight: 1.35 }}>
                          {item.name}
                        </span>
                      </div>
                      <p style={{ fontSize: 11, color: "#94a3b8", margin: "0 0 8px", paddingLeft: 34 }}>
                        {item.description ?? "Per 100g serving"}
                      </p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, paddingLeft: 34 }}>
                        <span style={{ fontSize: 10, color: "#f97316", background: "#fff7ed", borderRadius: 4, padding: "2px 6px", fontWeight: 600 }}>🔥 {item.energy_kcal ?? 0} kcal</span>
                        <span style={{ fontSize: 10, color: "#8b5cf6", background: "#f5f3ff", borderRadius: 4, padding: "2px 6px", fontWeight: 600 }}>{item.protein_g ?? 0}g P</span>
                        <span style={{ fontSize: 10, color: "#3b82f6", background: "#eff6ff", borderRadius: 4, padding: "2px 6px", fontWeight: 600 }}>{item.sodium_mg ?? 0}mg Na</span>
                        <span style={{ fontSize: 10, color: "#d97706", background: "#fffbeb", borderRadius: 4, padding: "2px 6px", fontWeight: 600 }}>⚡{item.potassium_mg ?? 0}K</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null
          )}

        {/* ── HEALTHY LIFESTYLE TIPS ── */}
        <div style={{ marginTop: 64, marginBottom: 48 }}>
          <h2 style={{ textAlign: "center", fontSize: "clamp(1.4rem,3vw,1.9rem)", fontWeight: 800, color: "#1e293b", margin: "0 0 8px" }}>
            Healthy <span style={{ color: "#0d9488" }}>Lifestyle Tips</span>
          </h2>
          <p style={{ textAlign: "center", color: "#64748b", fontSize: 14, marginBottom: 36 }}>
            Simple habits to support your kidney health journey
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
            {LIFESTYLE_TIPS.map((tip, i) => {
              const Icon = tip.icon;
              return (
                <div
                  key={i}
                  style={{
                    background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16,
                    padding: "28px 20px", textAlign: "center",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.05)", transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform  = "translateY(-3px)";
                    e.currentTarget.style.boxShadow  = "0 8px 24px rgba(13,148,136,0.13)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform  = "translateY(0)";
                    e.currentTarget.style.boxShadow  = "0 1px 4px rgba(0,0,0,0.05)";
                  }}
                >
                  <div style={{
                    width: 52, height: 52, borderRadius: 14,
                    background: "linear-gradient(135deg,#0d9488,#0f766e)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 14px",
                    boxShadow: "0 4px 12px rgba(13,148,136,0.28)",
                  }}>
                    <Icon size={22} color="#fff" />
                  </div>
                  <h4 style={{ fontWeight: 700, fontSize: 14, color: "#1e293b", margin: "0 0 6px" }}>{tip.title}</h4>
                  <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.65, margin: 0 }}>{tip.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── QUICK MEAL PLANNING BANNER ── */}
        <div style={{
          background: "linear-gradient(135deg,#0f2027 0%,#134e4a 60%,#0f766e 100%)",
          borderRadius: 20, padding: "36px 40px", marginBottom: 48,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0, opacity: 0.05,
            backgroundImage: "repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 32px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 32px)",
            pointerEvents: "none",
          }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
              <UtensilsCrossed size={22} color="#2dd4bf" />
              <h3 style={{ fontWeight: 800, fontSize: "clamp(1.1rem,2.5vw,1.35rem)", color: "#fff", margin: 0 }}>
                Quick Meal Planning Tips
              </h3>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 13 }}>
              {MEAL_TIPS.map((tip, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <Leaf size={14} color="#2dd4bf" style={{ marginTop: 3, flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.82)", fontSize: 14, lineHeight: 1.6 }}>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── BACK BUTTON ── */}
        <div style={{ textAlign: "center" }}>
          <Button
            onClick={() => navigate("/result")}
            variant="hero"
            
          >
            <ArrowLeft size={15} />
            Back to Prediction
          </Button>
        </div>
      </div>

      {/* ── FLOATING CHAT BUTTON ── */}
      <button
        onClick={() => setChatOpen(true)}
        style={{
          position: "fixed", bottom: 24, right: 24, zIndex: 40,
          width: 52, height: 52, borderRadius: "50%", border: "none", cursor: "pointer",
          background: "linear-gradient(135deg,#0d9488,#0f766e)",
          boxShadow: "0 4px 20px rgba(13,148,136,0.45)",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "transform 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <MessageCircle size={22} color="#fff" />
      </button>

      {/* ── CHAT PANEL ── */}
      {chatOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 50,
          background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            background: "#fff", width: "100%", maxWidth: 420,
            height: "80vh", maxHeight: 600,
            borderRadius: "20px 20px 0 0",
            display: "flex", flexDirection: "column", overflow: "hidden",
            boxShadow: "0 -8px 40px rgba(0,0,0,0.15)",
          }}>
            {/* Header */}
            <div style={{
              padding: "16px 20px",
              borderBottom: "1px solid #f1f5f9",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              background: "linear-gradient(90deg,#0d9488,#0f766e)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: "50%",
                  background: "rgba(255,255,255,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <MessageCircle size={16} color="#fff" />
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14, color: "#fff", margin: 0 }}>Food Assistant</p>
                  <p style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", display: "flex", alignItems: "center", gap: 4, margin: 0 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#86efac", display: "inline-block" }} />
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                style={{ background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", borderRadius: 6, padding: 6, display: "flex" }}
              >
                <X size={16} color="#fff" />
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ display: "flex", justifyContent: msg.sender === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{
                    maxWidth: "78%", padding: "10px 14px", fontSize: 13, lineHeight: 1.55,
                    borderRadius: msg.sender === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                    background: msg.sender === "user" ? "#0d9488" : "#f1f5f9",
                    color: msg.sender === "user" ? "#fff" : "#1e293b",
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div style={{ padding: "12px 16px", borderTop: "1px solid #f1f5f9", display: "flex", gap: 8 }}>
              <input
                type="text"
                placeholder="Ask about food..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                style={{
                  flex: 1, border: "1px solid #e2e8f0", borderRadius: 10,
                  padding: "10px 14px", fontSize: 13, outline: "none",
                  color: "#1e293b", background: "#f8fafc",
                }}
              />
              <button
                onClick={handleSend}
                style={{
                  width: 40, height: 40, borderRadius: 10, border: "none", cursor: "pointer",
                  background: "#0d9488", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}
              >
                <Send size={16} color="#fff" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
