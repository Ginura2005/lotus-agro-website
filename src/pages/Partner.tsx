import React, { useState } from "react";
import SEO from "../components/SEO";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  Truck, 
  Briefcase, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe,
  TrendingUp,
  User,
  Mail,
  Building2,
  MapPin,
  Send,
  Loader2
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

type PartnerType = "sales" | "distributor" | "project";

export default function Partner() {
  const [activeTab, setActiveTab] = useState<PartnerType>("sales");
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    location: "",
    reason: ""
  });

  const partnerInfo = {
    sales: {
      title: "Sales Partner",
      icon: Users,
      description: "Ideal for independent consultants and small agencies looking to offer biological solutions to their existing client base.",
      benefits: [
        "High commission rates on every sale",
        "Technical training and sales collateral",
        "Lead protection and dedicated support",
        "No inventory requirements"
      ],
      requirements: [
        "Established network in agriculture or waste sectors",
        "Basic understanding of biological systems",
        "Commitment to sustainable practices"
      ]
    },
    distributor: {
      title: "Regional Distributor",
      icon: Truck,
      description: "For established distribution companies with warehousing and logistics capabilities in specific geographic regions.",
      benefits: [
        "Exclusive regional rights",
        "Wholesale pricing and bulk margins",
        "Marketing support and co-branded campaigns",
        "Priority supply and technical training for staff"
      ],
      requirements: [
        "Warehousing and logistics infrastructure",
        "Active sales force in the region",
        "Minimum annual volume commitments"
      ]
    },
    project: {
      title: "Project Partner",
      icon: Briefcase,
      description: "For engineering firms and environmental consultants implementing large-scale bioremediation or waste projects.",
      benefits: [
        "Custom formulation development",
        "On-site technical supervision",
        "Project-based pricing models",
        "Joint research and case study opportunities"
      ],
      requirements: [
        "Proven track record in environmental projects",
        "In-house engineering or technical team",
        "Capacity for large-scale implementation"
      ]
    }
  };

  const currentPartner = partnerInfo[activeTab];

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const payloadData = {
        name: formData.name,
        email: formData.email,
        company: formData.company,
        location: formData.location,
        message: formData.reason, // Map reason to message for DB rules
        type: "partner",
        partnerType: activeTab,
        createdAt: Timestamp.now()
      };

      await addDoc(collection(db, "leads"), payloadData);

      // Forward to email
      try {
        await fetch("/api/send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subject: `New Partner Application (${activeTab}) from ${formData.name}`,
            text: `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nLocation: ${formData.location}\nPartner Type: ${activeTab}\nReason: ${formData.reason}`,
            html: `
              <h3>New Partner Application</h3>
              <p><strong>Name:</strong> ${formData.name}</p>
              <p><strong>Email:</strong> ${formData.email}</p>
              <p><strong>Company:</strong> ${formData.company}</p>
              <p><strong>Location:</strong> ${formData.location}</p>
              <p><strong>Partner Type:</strong> ${activeTab}</p>
              <p><strong>Reason:</strong> ${formData.reason}</p>
            `
          })
        });
      } catch (emailError) {
        console.error("Failed to forward email:", emailError);
        // We don't block the user if email fails, as it's already in Firestore
      }
      
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        location: "",
        reason: ""
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "leads");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      <SEO
        title="Partner With Us | Lotus Agro Bio Trend Partnership Program"
        description="Join Lotus Agro's global network of partners. We offer Sales Partner, Regional Distributor, and Project Partner programs for the Bio Trend microbial biotechnology platform in Sri Lanka and worldwide."
        keywords="partner with lotus agro, biotrend partnership, bio trend distributor Sri Lanka, sales partner program biotech, agricultural business opportunity Sri Lanka"
        path="/partner"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biotrend.co" },
              { "@type": "ListItem", "position": 2, "name": "Partner", "item": "https://biotrend.co/partner" }
            ]
          }
        ]}
      />
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f0fff4] via-white to-[#f9fff0]" />
        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-semibold text-text-main mb-8 leading-tight tracking-tight">
              Grow with<br />
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Lotus Agro
              </span>
            </h1>
            <p className="text-2xl text-text-main/60 max-w-3xl mx-auto leading-relaxed">
              Join our global network of partners and bring the world's most advanced biological solutions to your market.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partner Type Tabs */}
      <section className="py-12 bg-white sticky top-20 z-40 border-b border-primary/10">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="bg-[#F3F5F4] p-2 rounded-full grid grid-cols-3">
            {(Object.keys(partnerInfo) as PartnerType[]).map((type) => (
              <button
                key={type}
                onClick={() => {
                  setActiveTab(type);
                  setStep(1);
                }}
                className={cn(
                  "flex flex-col sm:flex-row items-center justify-center gap-2 px-4 py-4 rounded-full font-medium transition-all duration-300",
                  activeTab === type ? "bg-primary text-white shadow-lg" : "text-text-main/60 hover:text-text-main"
                )}
              >
                {React.createElement(partnerInfo[type].icon, { className: "w-5 h-5" })}
                <span className="text-sm sm:text-base">{partnerInfo[type].title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Details Section */}
          <section className="py-24 bg-white">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-20">
                <div>
                  <h2 className="text-4xl font-semibold text-text-main mb-6">{currentPartner.title} Program</h2>
                  <p className="text-xl text-text-main/70 mb-12 leading-relaxed">
                    {currentPartner.description}
                  </p>
                  
                  <div className="space-y-12">
                    <div>
                      <h3 className="text-sm font-bold text-secondary uppercase tracking-widest mb-6">Key Benefits</h3>
                      <div className="grid sm:grid-cols-2 gap-6">
                        {currentPartner.benefits.map((benefit, i) => (
                          <div key={i} className="flex gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-text-main/70">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-secondary uppercase tracking-widest mb-6">Requirements</h3>
                      <div className="space-y-4">
                        {currentPartner.requirements.map((req, i) => (
                          <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-bg-light border border-primary/5">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span className="text-text-main/80 font-medium">{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Multi-step Form */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-[2.5rem] blur-3xl opacity-50" />
                  <div className="relative bg-white rounded-[2.5rem] p-8 sm:p-12 border border-primary/10 shadow-2xl">
                    {isSubmitted ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-20"
                      >
                        <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-8">
                          <CheckCircle2 className="w-12 h-12 text-secondary" />
                        </div>
                        <h3 className="text-3xl font-semibold text-text-main mb-4">Application Received!</h3>
                        <p className="text-lg text-text-main/60 mb-8">
                          Our partnership team will review your profile and contact you within 48 hours to discuss the next steps.
                        </p>
                        <button 
                          onClick={() => { setIsSubmitted(false); setStep(1); }}
                          className="text-primary font-bold hover:underline"
                        >
                          Submit another application
                        </button>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleSubmit}>
                        <div className="flex items-center gap-4 mb-10">
                          {[1, 2, 3].map((s) => (
                            <div key={s} className="flex-1 h-1.5 rounded-full bg-[#F3F5F4] overflow-hidden">
                              <motion.div 
                                initial={false}
                                animate={{ width: step >= s ? "100%" : "0%" }}
                                className="h-full bg-primary"
                              />
                            </div>
                          ))}
                        </div>

                        <AnimatePresence mode="wait">
                          {step === 1 && (
                            <motion.div
                              key="step1"
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              className="space-y-6"
                            >
                              <h3 className="text-2xl font-semibold text-text-main mb-6">Personal Information</h3>
                              <div className="space-y-4">
                                <div>
                                  <label className="block text-sm font-semibold text-text-main mb-2">Full Name</label>
                                  <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-main/30" />
                                    <input 
                                      type="text" 
                                      name="name"
                                      value={formData.name}
                                      onChange={handleChange}
                                      required 
                                      className="w-full pl-12 pr-4 py-4 bg-bg-light border-2 border-transparent focus:border-secondary focus:bg-white rounded-2xl transition-all outline-none" 
                                      placeholder="John Doe" 
                                    />
                                  </div>
                                </div>
                                <div>
                                  <label className="block text-sm font-semibold text-text-main mb-2">Email Address</label>
                                  <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-main/30" />
                                    <input 
                                      type="email" 
                                      name="email"
                                      value={formData.email}
                                      onChange={handleChange}
                                      required 
                                      className="w-full pl-12 pr-4 py-4 bg-bg-light border-2 border-transparent focus:border-secondary focus:bg-white rounded-2xl transition-all outline-none" 
                                      placeholder="john@example.com" 
                                    />
                                  </div>
                                </div>
                              </div>
                              <button type="button" onClick={nextStep} className="w-full py-5 rounded-2xl bg-primary text-white font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                                Next Step
                                <ArrowRight className="w-5 h-5" />
                              </button>
                            </motion.div>
                          )}

                          {step === 2 && (
                            <motion.div
                              key="step2"
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              className="space-y-6"
                            >
                              <h3 className="text-2xl font-semibold text-text-main mb-6">Business Details</h3>
                              <div className="space-y-4">
                                <div>
                                  <label className="block text-sm font-semibold text-text-main mb-2">Company Name</label>
                                  <div className="relative">
                                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-main/30" />
                                    <input 
                                      type="text" 
                                      name="company"
                                      value={formData.company}
                                      onChange={handleChange}
                                      required 
                                      className="w-full pl-12 pr-4 py-4 bg-bg-light border-2 border-transparent focus:border-secondary focus:bg-white rounded-2xl transition-all outline-none" 
                                      placeholder="Acme Corp" 
                                    />
                                  </div>
                                </div>
                                <div>
                                  <label className="block text-sm font-semibold text-text-main mb-2">Location / Region</label>
                                  <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-main/30" />
                                    <input 
                                      type="text" 
                                      name="location"
                                      value={formData.location}
                                      onChange={handleChange}
                                      required 
                                      className="w-full pl-12 pr-4 py-4 bg-bg-light border-2 border-transparent focus:border-secondary focus:bg-white rounded-2xl transition-all outline-none" 
                                      placeholder="City, Country" 
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-4">
                                <button type="button" onClick={prevStep} className="flex-1 py-5 rounded-2xl bg-[#F3F5F4] text-text-main font-bold hover:bg-[#E8EAE9] transition-all">
                                  Back
                                </button>
                                <button type="button" onClick={nextStep} className="flex-[2] py-5 rounded-2xl bg-primary text-white font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                                  Next Step
                                  <ArrowRight className="w-5 h-5" />
                                </button>
                              </div>
                            </motion.div>
                          )}

                          {step === 3 && (
                            <motion.div
                              key="step3"
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              className="space-y-6"
                            >
                              <h3 className="text-2xl font-semibold text-text-main mb-6">Final Details</h3>
                              <div>
                                <label className="block text-sm font-semibold text-text-main mb-2">Why do you want to partner with us?</label>
                                <textarea 
                                  name="reason"
                                  value={formData.reason}
                                  onChange={handleChange}
                                  required 
                                  rows={4} 
                                  className="w-full p-4 bg-bg-light border-2 border-transparent focus:border-secondary focus:bg-white rounded-2xl transition-all outline-none resize-none" 
                                  placeholder="Tell us about your goals..." 
                                />
                              </div>
                              <div className="flex gap-4">
                                <button type="button" onClick={prevStep} className="flex-1 py-5 rounded-2xl bg-[#F3F5F4] text-text-main font-bold hover:bg-[#E8EAE9] transition-all">
                                  Back
                                </button>
                                <button 
                                  type="submit" 
                                  disabled={isSubmitting}
                                  className="flex-[2] py-5 rounded-2xl bg-secondary text-text-main font-bold hover:bg-secondary/90 transition-all flex items-center justify-center gap-2 shadow-xl shadow-secondary/20 disabled:opacity-50"
                                >
                                  {isSubmitting ? (
                                    <>
                                      <Loader2 className="w-5 h-5 animate-spin" />
                                      Submitting...
                                    </>
                                  ) : (
                                    <>
                                      Submit Application
                                      <Send className="w-5 h-5" />
                                    </>
                                  )}
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>

      {/* Global Impact Section */}
      <section className="py-24 bg-bg-light">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-text-main mb-4">Our Global Network</h2>
            <p className="text-xl text-text-main/60">Join 100+ partners across 15 countries transforming agriculture</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Active Partners", value: "120+", icon: Users },
              { label: "Countries", value: "15", icon: Globe },
              { label: "Hectares Restored", value: "500k+", icon: Zap },
              { label: "Partner Growth", value: "45%", icon: TrendingUp },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-primary/5 text-center shadow-sm">
                <stat.icon className="w-8 h-8 text-secondary mx-auto mb-4" />
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-text-main/50 uppercase tracking-wider font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
