import React, { useState } from "react";
import SEO from "../components/SEO";
import { motion } from "motion/react";
import { 
  Mail, 
  Phone, 
  Building2, 
  Send, 
  User, 
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Loader2,
  X
} from "lucide-react";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164 } from "../siteConfig";
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    industry: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    
    try {
      await addDoc(collection(db, "leads"), {
        ...formData,
        type: "contact",
        createdAt: Timestamp.now()
      });

      // Forward to email (non-blocking)
      fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: `New Contact Form Submission from ${formData.name}`,
          text: `Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.organization}\nIndustry: ${formData.industry}\nMessage: ${formData.message}`,
          html: `<h3>New Contact Form Submission</h3><p><strong>Name:</strong> ${formData.name}</p><p><strong>Email:</strong> ${formData.email}</p><p><strong>Organization:</strong> ${formData.organization}</p><p><strong>Industry:</strong> ${formData.industry}</p><p><strong>Message:</strong> ${formData.message}</p>`
        })
      }).catch((emailError) => {
        console.error("Failed to forward email:", emailError);
      });
      
      setIsSubmitted(true);
      setFormData({ name: "", email: "", organization: "", industry: "", message: "" });
    } catch (error) {
      console.error("Failed to submit contact form:", error);
      setErrorMessage(`Something went wrong. Please try again or email us directly at ${CONTACT_EMAIL}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen pt-20">
      <SEO
        title="Contact Lotus Agro | Get Expert Microbial Solutions in Sri Lanka"
        description={`Contact Lotus Agro (Bio Trend) for inquiries about bio-fertilisers, waste management, industrial biologicals, and partnerships in Sri Lanka. Reach us by email at ${CONTACT_EMAIL} or WhatsApp ${CONTACT_PHONE_DISPLAY}. We respond within 24 hours.`}
        keywords="contact lotus agro, contact biotrend, lotus agro Sri Lanka contact, bio trend enquiry, buy bio fertilizer Sri Lanka, waste management consultation Sri Lanka"
        path="/contact"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biotrend.co" },
              { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://biotrend.co/contact" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Lotus Agro",
            "url": "https://biotrend.co/contact",
            "description": "Get in touch with Lotus Agro's team for bio-fertiliser, waste management, and industrial biological solutions.",
            "mainEntity": {
              "@type": "Organization",
              "name": "Lotus Agro",
              "alternateName": "Bio Trend",
              "url": "https://biotrend.co",
              "email": CONTACT_EMAIL,
              "telephone": CONTACT_PHONE_E164,
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "telephone": CONTACT_PHONE_E164,
                  "contactType": "customer service",
                  "email": CONTACT_EMAIL,
                  "areaServed": "LK",
                  "availableLanguage": ["en", "si"],
                  "hoursAvailable": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    "opens": "08:00",
                    "closes": "18:00"
                  }
                }
              ],
              "sameAs": [
                "https://www.facebook.com/profile.php?id=61583455562472",
                "https://lk.linkedin.com/in/harindu-perera-475a00259"
              ]
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What makes Lotus Agro's microbial platform different from other fertilisers?",
                "acceptedAnswer": { "@type": "Answer", "text": "Lotus Agro's Bio Trend fourth-generation platform uses carefully engineered multi-species microbial consortia — not single strains. This provides resilience, stability, and effectiveness across diverse soil types and climatic conditions, building permanent soil health that compounds over seasons." }
              },
              {
                "@type": "Question",
                "name": "How long until results are visible after using Bio Trend products?",
                "acceptedAnswer": { "@type": "Answer", "text": "Initial improvements in soil biology and moisture retention appear in Weeks 1-2. Visible plant health improvements develop by Months 2-3. Significant yield and quality improvements manifest from Month 4 onwards as the ecosystem stabilises." }
              },
              {
                "@type": "Question",
                "name": "Can Lotus Agro solutions be integrated with existing farming operations?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. Bio Trend products integrate seamlessly with conventional and organic farming practices. Implementation is gradual and does not require disruption to current operations. Both drip irrigation and spray application are supported." }
              },
              {
                "@type": "Question",
                "name": "What technical support does Lotus Agro provide after purchase?",
                "acceptedAnswer": { "@type": "Answer", "text": "Lotus Agro provides full technical support including initial soil and site assessment, custom solution design, implementation guidance, ongoing monitoring, and continuous optimisation via WhatsApp, email, and on-site visits for larger operations." }
              }
            ]
          }
        ]}
      />
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-[#094A2E]" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"
        />
        <div className="relative container-custom text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-semibold mb-8 leading-tight tracking-tight">
              Let's build the future<br />
              <span className="text-secondary">together</span>
            </h1>
            <p className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Connect with our team to discuss how Lotus Agro can transform your operations with proven biological solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 -mt-12 lg:-mt-20 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <div className="lg:sticky lg:top-32 bg-white/80 backdrop-blur-xl p-8 sm:p-10 rounded-[2rem] border border-primary/10 shadow-xl">
                <h2 className="text-3xl sm:text-4xl font-semibold text-text-main mb-6">Get in touch</h2>
                <p className="text-lg text-text-main/70 leading-relaxed mb-10">
                  Whether you're looking to restore depleted soil, manage organic waste, or implement industrial bioremediation—we're here to help.
                </p>

                <div className="space-y-6">
                  {[
                    { title: "Partnership Opportunities", description: "Explore collaboration on research, distribution, or custom solutions." },
                    { title: "Technical Support", description: "Get expert assistance with implementation and optimization." },
                    { title: "Consultations", description: "Schedule a detailed assessment of your specific needs and challenges." }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 + (i * 0.1) }}
                      className="flex gap-4"
                    >
                      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-secondary mt-2.5" />
                      <div>
                        <h3 className="text-base font-semibold text-text-main mb-1">{item.title}</h3>
                        <p className="text-sm text-text-main/60">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-text-main/10">
                  <div className="space-y-4">
                    <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 text-[#1A1A1A]/70 hover:text-secondary transition-colors group">
                      <Mail className="w-5 h-5 text-secondary group-hover:scale-110 transition-transform" />
                      <span className="font-medium">{CONTACT_EMAIL}</span>
                    </a>
                    <a href={`tel:${CONTACT_PHONE_E164}`} className="flex items-center gap-3 text-text-main/70 hover:text-primary transition-colors group">
                      <Phone className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                      <span className="font-medium">{CONTACT_PHONE_DISPLAY}</span>
                    </a>
                    <div className="flex items-center gap-3 text-text-main/70">
                      <Building2 className="w-5 h-5 text-primary" />
                      <span className="font-medium">Sri Lanka &amp; Global Operations</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <div className="relative h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-[2rem] blur-2xl" />
                <div className="relative h-full bg-white/70 backdrop-blur-2xl rounded-[2rem] p-6 sm:p-10 border border-white/40 shadow-2xl">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="h-full flex flex-col items-center justify-center text-center py-20"
                    >
                      <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-12 h-12 text-secondary" />
                      </div>
                      <h3 className="text-3xl font-semibold text-text-main mb-4">Message sent!</h3>
                      <p className="text-lg text-text-main/70">
                        We'll get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Error banner */}
                      {errorMessage && (
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                          <span className="flex-1">{errorMessage}</span>
                          <button type="button" onClick={() => setErrorMessage("")} aria-label="Dismiss error" className="text-red-400 hover:text-red-600 transition-colors mt-0.5 flex-shrink-0">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="name" className="block text-sm font-semibold text-text-main mb-2">Full Name *</label>
                          <div className="relative group">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-main/40 group-focus-within:text-secondary transition-colors" />
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="John Smith"
                              maxLength={200}
                              className="w-full pl-12 pr-4 py-3.5 bg-white/60 backdrop-blur-xl border-2 border-white/40 rounded-xl focus:border-secondary focus:bg-white focus:outline-none transition-all text-text-main placeholder:text-text-main/40"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-sm font-semibold text-text-main mb-2">Email Address *</label>
                          <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-main/40 group-focus-within:text-secondary transition-colors" />
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="john@company.com"
                              maxLength={254}
                              className="w-full pl-12 pr-4 py-3.5 bg-white/60 backdrop-blur-xl border-2 border-white/40 rounded-xl focus:border-secondary focus:bg-white focus:outline-none transition-all text-text-main placeholder:text-text-main/40"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="organization" className="block text-sm font-semibold text-text-main mb-2">Organization *</label>
                          <div className="relative group">
                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-main/40 group-focus-within:text-secondary transition-colors" />
                            <input
                              type="text"
                              id="organization"
                              name="organization"
                              value={formData.organization}
                              onChange={handleChange}
                              placeholder="Your Company"
                              maxLength={200}
                              className="w-full pl-12 pr-4 py-3.5 bg-white/60 backdrop-blur-xl border-2 border-white/40 rounded-xl focus:border-secondary focus:bg-white focus:outline-none transition-all text-text-main placeholder:text-text-main/40"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="industry" className="block text-sm font-semibold text-text-main mb-2">Industry *</label>
                          <select
                            id="industry"
                            name="industry"
                            value={formData.industry}
                            onChange={handleChange}
                            className="w-full px-4 py-3.5 bg-white/60 backdrop-blur-xl border-2 border-white/40 rounded-xl focus:border-secondary focus:bg-white focus:outline-none transition-all text-text-main"
                            required
                          >
                            <option value="">Select Industry</option>
                            <option value="agriculture">Agriculture & Farming</option>
                            <option value="waste">Waste Management</option>
                            <option value="industrial">Industrial Manufacturing</option>
                            <option value="water">Water Treatment</option>
                            <option value="remediation">Bioremediation</option>
                            <option value="research">Research & Education</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-text-main mb-2">Message *</label>
                        <div className="relative group">
                          <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-text-main/40 group-focus-within:text-secondary transition-colors" />
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={5}
                            maxLength={5000}
                            placeholder="Tell us about your project or challenge..."
                            className="w-full pl-12 pr-4 py-3.5 bg-white/60 backdrop-blur-xl border-2 border-white/40 rounded-xl focus:border-secondary focus:bg-white focus:outline-none transition-all resize-none text-text-main placeholder:text-text-main/40"
                            required
                          />
                        </div>
                        <div className="text-xs text-text-main/40 text-right mt-1">{formData.message.length}/5000</div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group w-full py-4 mt-2 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-all duration-300 shadow-xl shadow-primary/20 hover:shadow-primary/40 flex items-center justify-center gap-3 text-[15px] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gradient-to-b from-white to-bg-light">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-semibold text-text-main mb-6">Common questions</h2>
            <p className="text-xl text-text-main/60">
              Quick answers to help you understand our approach
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              { 
                question: "What makes your platform different?", 
                answer: "Our fourth-generation platform uses carefully engineered microbial consortia—not single strains. This provides resilience, stability, and effectiveness across diverse conditions." 
              },
              { 
                question: "How long until we see results?", 
                answer: "Initial improvements in soil biology can be measured within 60-90 days. Significant yield and quality improvements typically manifest in 6-12 months as the ecosystem stabilizes." 
              },
              { 
                question: "Is this compatible with existing operations?", 
                answer: "Yes. Our solutions integrate seamlessly with current farming and industrial practices. We work with you to implement changes gradually with minimal disruption." 
              },
              { 
                question: "What kind of support do you provide?", 
                answer: "Full technical support including initial assessment, custom solution design, implementation guidance, ongoing monitoring, and continuous optimization protocols." 
              }
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="relative bg-white/50 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-secondary/30 transition-all duration-300">
                  <h3 className="text-xl font-semibold text-text-main mb-3">{faq.question}</h3>
                  <p className="text-text-main/70 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#094A2E]" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }} />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-white mb-8 leading-tight">
              Prefer to talk first?
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
              Schedule a call with our team to discuss your needs and explore how we can help.
            </p>
            <a 
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-secondary text-primary font-medium hover:bg-secondary/90 transition-all duration-300 shadow-2xl shadow-secondary/20 hover:shadow-secondary/40 text-lg"
            >
              <Mail className="w-5 h-5" />
              {CONTACT_EMAIL}
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
