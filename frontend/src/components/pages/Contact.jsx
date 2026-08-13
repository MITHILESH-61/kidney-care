import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { CONTACT_API_END_POINT } from "../../utils/constant";
import {
  Activity, AlertCircle, CheckCircle,
  Loader2, Mail, MapPin, MessageSquare,
  Phone, Send, User,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "", email: "", subject: "", message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors]     = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim())    newErrors.name    = "Name is required";
    if (!formData.email.trim())   newErrors.email   = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
                                  newErrors.email   = "Please enter a valid email";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // ── Send to your Node.js backend ──
      const res = await fetch(`${CONTACT_API_END_POINT}/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent successfully!");
        setIsSubmitted(true);
      } else {
        toast.error(data.message || "Failed to send message");
      }
    } catch (err) {
      console.error("Contact error:", err);
      toast.error("Server not reachable. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitted(false);
    setErrors({});
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "aditya@acet.ac.in",
      link: "mailto:aditya@acet.ac.in",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 9876543210",
      link: "tel:+919876543210",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Aditya University Campus",
      link: null,
    },
  ];

  return (
    <div className="bg-blue-50 flex-1 pt-16 md:pt-20">

      {/* Hero */}
      <section className="section-padding gradient-hero-bg relative overflow-hidden">
        <div className="container-max relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              Have questions about our system or need assistance? We're here to
              help. Reach out to us anytime.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-max grid lg:grid-cols-3 gap-8">

          {/* Left — Info */}
          <div className="space-y-6">
            {contactInfo.map((item, index) => (
              <div key={index} className="glass-card p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{item.title}</div>
                    {item.link ? (
                      <a href={item.link} className="font-medium hover:text-primary">
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-medium">{item.value}</div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Project Info */}
            <div className="glass-card p-6 border-l-4 border-[#10B5CB]">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">About This Project</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                KidneyCare AI is developed as a B.Tech Final Year Project,
                combining healthcare and artificial intelligence to create a
                meaningful impact on kidney disease prevention.
              </p>
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-2 glass-card p-6 md:p-8">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label>Your Name</Label>
                    <Input
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <Label>Email Address</Label>
                    <Input
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Label>Subject</Label>
                  <Input
                    name="subject"
                    placeholder="How can we help you?"
                    value={formData.subject}
                    onChange={handleInputChange}
                  />
                  {errors.subject && (
                    <p className="text-xs text-destructive mt-1">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <Label>Message</Label>
                  <Textarea
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive mt-1">{errors.message}</p>
                  )}
                </div>

                <Button type="submit" variant="hero" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>

            ) : (
              /* ── Success State ── */
              <div className="text-center py-12">
                <div style={{
                  width: "72px", height: "72px", borderRadius: "50%",
                  background: "#dcfce7", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px",
                }}>
                  <CheckCircle style={{ width: "36px", height: "36px", color: "#16a34a" }} />
                </div>
                <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
                <p className="text-muted-foreground mb-2">
                  Thank you for reaching out. We've received your message.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  A confirmation email has been sent to{" "}
                  <span className="font-medium text-foreground">{formData.email}</span>
                </p>
                <Button variant="outline" onClick={resetForm}>
                  Send Another Message
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="section-padding bg-muted/50">
        <div className="container-max">
          <div className="glass-card p-8 md:p-12 max-w-4xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <h2 className="text-xl font-bold mb-4">Important Disclaimer</h2>
                <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">For Educational Purposes Only:</strong>{" "}
                    KidneyCare AI is developed as an academic project and is intended
                    for educational and demonstration purposes only.
                  </p>
                  <p>
                    <strong className="text-foreground">Not Medical Advice:</strong>{" "}
                    The predictions and recommendations provided by this system are
                    based on machine learning algorithms and should not be considered
                    as medical advice.
                  </p>
                  <p>
                    <strong className="text-foreground">Data Privacy:</strong>{" "}
                    Any data entered into this system is processed locally and is not
                    stored or transmitted to external servers.
                  </p>
                  <p>
                    <strong className="text-foreground">Seek Professional Help:</strong>{" "}
                    If you suspect you have kidney disease or any other health condition,
                    please seek immediate medical attention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;
