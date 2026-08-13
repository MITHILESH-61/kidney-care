import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  Activity,
  Brain,
  Heart,
  Salad,
  Shield,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  GraduationCap,
  User,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description:
      "Advanced machine learning algorithms analyze your medical data to predict CKD risk with high accuracy.",
  },
  {
    icon: Salad,
    title: "Personalized Diet Plans",
    description:
      "Get customized dietary recommendations based on your health condition and nutritional needs.",
  },
  {
    icon: Shield,
    title: "Early Detection",
    description:
      "Identify potential kidney issues before they become serious, enabling proactive healthcare.",
  },
  {
    icon: TrendingUp,
    title: "Health Monitoring",
    description:
      "Track your kidney health metrics over time and understand your progress.",
  },
];

const stats = [
  { value: "95%", label: "Prediction Accuracy" },
  { value: "ML", label: "Used Random Forest" },
  { value: "50+", label: "Diet Plans" },
  { value: "24/7", label: "Available" },
];

const benefits = [
  "Non-invasive health assessment",
  "Instant results and recommendations",
  "Evidence-based dietary guidance",
  "User-friendly interface",
  "Secure and private",
  "Accessible anywhere, anytime",
];

const developers = [
  {
    name: "Yugendra",
    role: "ML & Backend Developer",
    description: "Designed and implemented the Random Forest ensemble CKD prediction model and backend edge functions.",
    initials: "Y",
    color: "from-blue-500 to-cyan-500",
    link: "https://www.linkedin.com/in/bommidi-yugendra-gopi-305729262",
  },
  {
    name: "Santhosh",
    role: "UI/UX & Diet Module",
    description: "Designed the diet recommendation system, user experience flows, and visual health reports.",
    initials: "S",
    color: "from-green-500 to-emerald-500",
    link: "https://www.linkedin.com/in/durga-santhosh-donga-9ab5b2325/",

  },
  {
    name: "Mithlesh",
    role: "Frontend Developer",
    description: "Built the responsive React UI, prediction form, and interactive result dashboard with animations.",
    initials: "M",
    color: "from-purple-500 to-violet-500",
    link: "https://www.linkedin.com/in/mmithilesh/",
  },
  {
    name: "Devi",
    role: "Data & Research",
    description: "Curated the medical dataset, validated clinical parameters, and researched KDIGO staging guidelines",
    initials: "D",
    color: "from-pink-500 to-rose-500",
    link: "https://www.linkedin.com/in/devi-bekkam-2b9097380/",

  },
];

const guide = {
  name: "Dr. M. Anil Kumar",
  title: "Associate Professor, M.Tech, Ph.D.",
  institution: "Aditya College of Engineering and Technology",
  location: "Surampalem, Kakinada, Andhra Pradesh",
  description: "Dr. M. Anil Kumar is our esteemed project guide who provided invaluable mentorship and technical direction throughout the development of KidneyCare AI. With expertise in machine learning and healthcare informatics, he guided the team in designing clinically relevant prediction models and ensuring the system meets medical standards.",
};

export const Home = () => {
    const [revealedDev, setRevealedDev] = useState(null);

  return (
    <div className="flex-1 pt-16 md:pt-20">
    
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden ">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Medical background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40"  />
        </div>

        <div className="container-max relative z-10 px-4 md:px-8">
          <div className="max-w-3xl">
            

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-up [animation-delay:100ms]">
              AI-Based Chronic Kidney Disease Prediction &{" "}
              <span className="text-secondary">Diet Recommendation</span> System
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed animate-fade-up [animation-delay:200ms]">
              Harness the power of artificial intelligence to predict chronic
              kidney disease risk and receive personalized dietary
              recommendations for optimal kidney health.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up [animation-delay:300ms]">
              <Link to="/prediction">
                <Button variant="hero" size="lg" className="w-full sm:w-auto">
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  variant="hero-outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* Stats Section */}
      <section className="relative z-20 -mt-16 px-4 md:px-8">
        <div className="container-max">
          <div className="glass-card p-6 md:p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powered by <span className="gradient-text">Advanced AI</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our system combines cutting-edge machine learning with medical
              expertise to provide accurate predictions and actionable
              recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-6 hover-lift group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-muted/50">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose{" "}
                <span className="gradient-text">KidneyCare AI?</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our platform offers a comprehensive approach to kidney health
                management, combining predictive analytics with personalized
                nutrition guidance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 " />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link to="/prediction">
                  <Button variant="hero" size="lg">
                    Start Your Assessment
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="glass-card p-8 relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center">
                    <Heart className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">
                      Your Health Matters
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Early detection saves lives
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Chronic Kidney Disease affects millions worldwide. Our
                  AI-powered system helps identify risk factors early, giving
                  you the opportunity to take preventive action and maintain
                  optimal kidney health.
                </p>
              </div>
              {/* Decorative background */}
              <div className="absolute -top-4 -right-4 w-full h-full gradient-bg rounded-2xl opacity-10 -z-10" />
            </div>
          </div>
        </div>
      </section>

 <section className="section-padding">
      <div className="container-max">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Meet the <span className="gradient-text">Developers</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The talented team behind KidneyCare AI
          </p>
        </div>

        {/* Developers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {developers.map((dev, index) => (
            <div key={dev.name}>
              <div
                className="glass-card overflow-hidden cursor-pointer shadow-hover group transition-all duration-500"
                onClick={() =>
                  setRevealedDev(revealedDev === index ? null : index)
                }
                style={{
                  minHeight: revealedDev === index ? "280px" : "120px",
                }}
              >
                {/* Avatar / Eye Section */}
                <div
                  className={`relative w-full flex items-center justify-center bg-gradient-to-br ${dev.color} transition-all duration-500`}
                  style={{
                    height: revealedDev === index ? "140px" : "80px",
                  }}
                >
                  {revealedDev !== index ? (
                    <div className="flex gap-3">
                      <div className="w-8 h-5 bg-primary-foreground rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-foreground rounded-full" />
                      </div>
                      <div className="w-8 h-5 bg-primary-foreground rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-foreground rounded-full" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 rounded-full bg-primary-foreground/20 flex items-center justify-center border-2 border-primary-foreground/50">
                        <span className="text-3xl font-bold text-primary-foreground">
                          {dev.initials}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-3 text-center">
                  <p className="font-bold text-sm">{dev.name}</p>

                  {revealedDev === index && (
                    <div className="mt-2 space-y-2">
                      <p className="text-xs text-primary font-medium">
                        {dev.role}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {dev.description}
                      </p>
                      <a href={dev.link} target="_blank" rel="noopener noreferrer">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs mt-1"
                        >
                          More <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Guide */}
        <div className="glass-card p-6 md:p-8 shadow-hover">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold">Project Guide</h3>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#10b5cb] to-[#10b77f] flex items-center justify-center shadow-lg">
                <User className="w-16 h-16 text-primary-foreground" />
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold gradient-text">
                {guide.name}
              </h4>
              <p className="text-sm font-medium text-primary">
                {guide.title}
              </p>
              <p className="text-sm text-muted-foreground">
                {guide.institution}
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                {guide.location}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {guide.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* CTA Section */}
      <section className="section-padding gradient-hero-bg relative overflow-hidden">
        <div className="container-max relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Check Your Kidney Health?
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              Take the first step towards better kidney health. Our AI-powered
              prediction system is quick, easy, and confidential.
            </p>
            <Link to="/prediction">
              <Button
                variant="hero"
                
               
              >
                Start Free Assessment
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Decorative circles */}
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      </section>
      </div>
    
  );
};

export default Home;
