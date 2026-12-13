import React, { useState, useEffect } from "react";
import SEO from "../components/SEO";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { 
  TrendingDown, 
  Sprout, 
  Droplet, 
  ShieldCheck, 
  CheckCircle2, 
  Users, 
  Building2, 
  Clock, 
  ArrowRight,
  MessageSquare,
  Phone,
  Target,
  BarChart3
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "../firebase";

import { WHATSAPP_NUMBER } from "../siteConfig";
interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  benefits: string[];
  results: string;
}

export default function Agriculture() {
  const [activeTab, setActiveTab] = useState<"farmers" | "business">("farmers");

  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pQuery = query(collection(db, "products"), where("category", "==", "agriculture"));
        const sQuery = query(collection(db, "site_settings"), where("category", "in", ["global", "agriculture"]));
        
        const [pSnap, sSnap] = await Promise.all([getDocs(pQuery), getDocs(sQuery)]);
        
        const productsList = pSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];
        setProducts(productsList);

        const settingsMap: Record<string, string> = {};
        sSnap.docs.forEach(doc => { settingsMap[doc.id] = doc.data().value; });
        setSettings(settingsMap);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen pt-20">
      <SEO
        title="Agricultural Bio-Fertiliser Solutions | Lotus Agro Sri Lanka"
        description="Lotus Agro's Bio Trend natural microbial fertilisers cut input costs by 40–60% and increase crop yields by 18–30% for Sri Lankan rice, vegetable, and tea farmers. 100% natural. 50+ field trials. Results in 60–90 days."
        keywords="fertilizers Sri Lanka, bio fertilizer Sri Lanka, organic fertilizer Sri Lanka, microbial fertilizer, biotrend agriculture, rice farming Sri Lanka, regenerative agriculture, soil restoration Sri Lanka"
        path="/agriculture"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biotrend.co" },
              { "@type": "ListItem", "position": 2, "name": "Agriculture", "item": "https://biotrend.co/agriculture" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Agricultural Bio-Fertiliser Solutions",
            "description": "Natural microbial fertilisers that reduce chemical input costs by 40-60% and increase crop yields by 18-30% across rice, vegetables, maize, tea, and fruit crops.",
            "serviceType": "Agricultural Microbial Solutions",
            "provider": {
              "@type": "Organization",
              "name": "Lotus Agro",
              "url": "https://biotrend.co"
            },
            "areaServed": { "@type": "Country", "name": "Sri Lanka" },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Agriculture Products",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Bio Trend Microbial Bio-Fertiliser for Rice & Paddy" } },
                { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Bio Trend Soil Restoration Formula" } }
              ]
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "How to Use Lotus Agro Bio-Fertiliser",
            "description": "Simple three-step application process for Lotus Agro's microbial bio-fertiliser products.",
            "totalTime": "PT15M",
            "step": [
              {
                "@type": "HowToStep",
                "name": "Mix",
                "text": "Dilute the product in water as per the instructions on the label. Typical ratio is 1:100 to 1:500 depending on crop and stage.",
                "position": 1
              },
              {
                "@type": "HowToStep",
                "name": "Apply",
                "text": "Spray the diluted solution onto the soil surface or use via a drip irrigation system. Ensure coverage of the root zone.",
                "position": 2
              },
              {
                "@type": "HowToStep",
                "name": "Monitor",
                "text": "Observe soil moisture retention improvement in Week 1-2. Visible plant health improvements appear by Month 2-3. Measurable yield increases by Month 4+.",
                "position": 3
              }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How much can Lotus Agro reduce my fertiliser costs?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Lotus Agro's Bio Trend bio-fertilisers typically reduce total fertiliser input costs by 40-60% over two growing seasons as soil health improves and the natural nutrient cycle is restored."
                }
              },
              {
                "@type": "Question",
                "name": "How long does it take to see results?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Most farmers notice improved soil moisture retention in Weeks 1-2, visible plant health improvements in Months 2-3, and measurable yield increases from Month 4 onwards."
                }
              },
              {
                "@type": "Question",
                "name": "Are Lotus Agro products safe for organic farming certification?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. All Bio Trend products are 100% natural and biosafe, making them compatible with organic farming certification requirements. No synthetic chemicals are used."
                }
              },
              {
                "@type": "Question",
                "name": "Which crops does Bio Trend work with?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Bio Trend works with all major Sri Lankan crops including rice, paddy, vegetables, tea, coconut, maize, wheat, and fruit trees."
                }
              }
            ]
          }
        ]}
      />
      {/* Header Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f9fff0] via-[#f0fff5] to-[#e8f8f0]" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/3 right-1/3 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
        />
        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-semibold text-text-main mb-8 leading-tight tracking-tight">
              Agriculture that<br />
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                rebuilds soil
              </span>
            </h1>
            <p className="text-2xl text-text-main/60 max-w-3xl mx-auto leading-relaxed mb-12">
              Natural microbial solutions for farmers and agribusinesses that reduce inputs, increase yields, and restore soil health
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tab Switcher */}
      <section className="py-16 bg-white sticky top-20 z-40 border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="bg-[#F3F5F4] p-2 rounded-full flex">
            <button
              onClick={() => setActiveTab("farmers")}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium transition-all duration-300",
                activeTab === "farmers" ? "bg-primary text-white shadow-lg" : "text-text-main/60 hover:text-text-main"
              )}
            >
              <Users className="w-5 h-5" />
              For Farmers
            </button>
            <button
              onClick={() => setActiveTab("business")}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium transition-all duration-300",
                activeTab === "business" ? "bg-primary text-white shadow-lg" : "text-text-main/60 hover:text-text-main"
              )}
            >
              <Building2 className="w-5 h-5" />
              For Business
            </button>
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {activeTab === "farmers" ? (
          <motion.div
            key="farmers"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <section className="py-20 bg-gradient-to-b from-white to-bg-light">
              <div className="container-custom">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="mb-20"
                >
                  <h2 className="text-4xl font-semibold text-text-main mb-12 text-center">Simple solutions, powerful results</h2>
                  <div className="grid md:grid-cols-4 gap-6">
                    {[
                      { icon: TrendingDown, label: "Cut input costs by 40-60%" },
                      { icon: Sprout, label: "See results in 60-90 days" },
                      { icon: Droplet, label: "Better water retention" },
                      { icon: ShieldCheck, label: "100% natural & safe" },
                    ].map((item, i) => (
                      <div key={i} className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg text-center">
                        <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                        <p className="text-sm font-medium text-text-main">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-20"
                >
                  <h2 className="text-4xl font-semibold text-text-main mb-4">Choose your solution</h2>
                  <p className="text-lg text-text-main/60 mb-12">Simple, effective products for every farming need</p>
                  
                  {loading ? (
                    <div className="flex justify-center py-12"><div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin"/></div>
                  ) : (
                  <div className="grid lg:grid-cols-3 gap-8">
                    {products.map((prod, i) => (
                      <motion.div key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="group relative"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                        <div className="relative bg-white/60 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 hover:border-secondary/30 transition-all duration-500 h-full shadow-xl flex flex-col">
                          <h3 className="text-2xl font-semibold text-text-main mb-2">{prod.name}</h3>
                          <p className="text-text-main/60 mb-4">{prod.description || 'Elevate your agricultural output'}</p>
                          <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-3xl font-bold text-primary">Rs. {prod.price || "TBD"}</span>
                          </div>
                          <p className="text-sm font-semibold text-text-main mb-3 uppercase tracking-wider text-center">Benefits</p>
                          <ul className="space-y-3 mb-6">
                            {(prod.benefits || []).map((b, j) => (
                              <li key={j} className="flex gap-2 text-sm text-text-main/60 border border-white p-2 rounded-lg bg-white/60">
                                <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" /> {b}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-auto space-y-4 pt-4 border-t border-white/20">
                            <div className="flex justify-between items-center text-sm font-semibold">
                              <span className="text-text-main/60">Category:</span>
                              <span className="text-primary bg-primary/10 px-3 py-1 rounded-full uppercase text-xs">{prod.category}</span>
                            </div>
                            <Link to={`/`} className="w-full mt-4 flex justify-center py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                              Details
                            </Link>
                            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=I'm interested in ${prod.name}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent text-white font-medium hover:bg-accent/90 transition-all">
                              <MessageSquare className="w-4 h-4" />
                              Order via WhatsApp
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mb-20"
                >
                  <div className="bg-gradient-to-br from-primary to-[#094A2E] rounded-[2rem] p-12 text-white">
                    <h2 className="text-4xl font-semibold mb-8">How to use</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                      {[
                        { step: "1", title: "Mix", description: "Dilute product as per instructions on the label" },
                        { step: "2", title: "Apply", description: "Spray on soil or use in irrigation system" },
                        { step: "3", title: "Wait", description: "See improvements within 60-90 days" },
                      ].map((step, i) => (
                        <div key={i} className="text-center">
                          <div className="w-16 h-16 rounded-full bg-secondary text-primary flex items-center justify-center text-2xl font-bold mx-auto mb-4">{step.step}</div>
                          <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                          <p className="text-white/70">{step.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <h2 className="text-4xl font-semibold text-text-main mb-12 text-center">Results you can measure</h2>
                  <div className="grid md:grid-cols-3 gap-8">
                    {[
                      { timeline: "Week 1-2", result: "Improved soil structure and moisture" },
                      { timeline: "Month 2-3", result: "Visible plant health improvements" },
                      { timeline: "Month 4+", result: "Measurable yield increases" },
                    ].map((item, i) => (
                      <div key={i} className="bg-white/60 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-lg">
                        <Clock className="w-8 h-8 text-secondary mb-4" />
                        <div className="text-lg font-semibold text-primary mb-2">{item.timeline}</div>
                        <p className="text-text-main/70">{item.result}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>

            <section className="py-20 bg-accent text-white">
              <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                <MessageSquare className="w-16 h-16 mx-auto mb-6" />
                <h2 className="text-4xl font-semibold mb-6">Need help choosing?</h2>
                <p className="text-xl text-white/90 mb-8">Chat with our agriculture experts on WhatsApp for personalized recommendations</p>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=I need help choosing the right product for my farm`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-white text-accent font-medium hover:bg-white/90 transition-all text-lg shadow-2xl">
                  <Phone className="w-5 h-5" />
                  Start WhatsApp Chat
                </a>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="business"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <section className="py-20 bg-gradient-to-b from-white to-bg-light">
              <div className="container-custom">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="mb-20"
                >
                  <h2 className="text-5xl font-semibold text-text-main mb-8 text-center">Scale with confidence</h2>
                  <p className="text-xl text-text-main/60 text-center mb-16 max-w-3xl mx-auto">
                    Comprehensive solutions for agribusinesses, cooperatives, and large-scale farming operations
                  </p>
                  <div className="grid lg:grid-cols-3 gap-8">
                    {[
                      { icon: Target, title: "Custom Solutions", description: "Tailored microbial formulations for your specific crops, soil types, and scale" },
                      { icon: BarChart3, title: "Performance Tracking", description: "Detailed monitoring and reporting systems to measure ROI and soil health improvements" },
                      { icon: Users, title: "Dedicated Support", description: "On-site agronomist support and training for your team throughout implementation" },
                    ].map((item, i) => (
                      <div key={i} className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                        <div className="relative bg-white/60 backdrop-blur-2xl rounded-3xl p-10 border border-white/20 hover:border-secondary/30 transition-all duration-500 h-full shadow-xl">
                          <item.icon className="w-12 h-12 text-primary mb-6" />
                          <h3 className="text-2xl font-semibold text-text-main mb-4">{item.title}</h3>
                          <p className="text-text-main/70 leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-20"
                >
                  <h2 className="text-4xl font-semibold text-text-main mb-12">Success stories</h2>
                  <div className="space-y-8">
                    {[
                      { company: "Wayamba Farm Collective", scale: "500 hectares", result: "52% fertilizer reduction, 23% yield increase", timeline: "8 months" },
                      { company: "Rajarata AgriCorp", scale: "1,200 hectares", result: "48% input cost reduction, improved soil health markers", timeline: "12 months" },
                    ].map((story, i) => (
                      <div key={i} className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl blur-xl" />
                        <div className="relative bg-white/60 backdrop-blur-2xl rounded-3xl p-10 border border-white/20 hover:border-secondary/30 transition-all duration-500 shadow-xl">
                          <div className="grid md:grid-cols-3 gap-8">
                            <div>
                              <div className="text-sm text-secondary font-medium mb-2">Client</div>
                              <div className="text-xl font-semibold text-text-main">{story.company}</div>
                            </div>
                            <div>
                              <div className="text-sm text-secondary font-medium mb-2">Scale</div>
                              <div className="text-xl font-semibold text-text-main">{story.scale}</div>
                            </div>
                            <div>
                              <div className="text-sm text-secondary font-medium mb-2">Timeline</div>
                              <div className="text-xl font-semibold text-text-main">{story.timeline}</div>
                            </div>
                          </div>
                          <div className="mt-6 pt-6 border-t border-primary/10">
                            <div className="text-sm text-text-main/60 mb-2">Results</div>
                            <div className="text-lg text-text-main">{story.result}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="mb-20"
                >
                  <div className="bg-gradient-to-br from-primary to-[#094A2E] rounded-[2rem] p-12 text-white overflow-hidden relative">
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }} />
                    </div>
                    <div className="relative grid lg:grid-cols-2 gap-12 items-center">
                      <div>
                        <h2 className="text-4xl font-semibold mb-6">Backed by science</h2>
                        <p className="text-xl text-white/80 mb-8 leading-relaxed">
                          15+ years of research, 50+ field trials, and comprehensive data supporting every product we deploy.
                        </p>
                        <div className="space-y-4 mb-8">
                          {[
                            { metric: "Field Trials", value: settings['ag_field_trials'] || "50+" },
                            { metric: "Research Years", value: settings['global_research_years'] || "15+" },
                            { metric: "Microbial Strains", value: settings['global_strains'] || "200+" },
                          ].map((stat, i) => (
                            <div key={i} className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                              <div className="flex items-center justify-between">
                                <span className="text-white/80">{stat.metric}</span>
                                <span className="text-3xl font-bold text-secondary">{stat.value}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <Link to="/technology" className="inline-flex items-center gap-2 text-secondary font-medium text-lg hover:gap-4 transition-all">
                          View our research
                          <ArrowRight className="w-5 h-5" />
                        </Link>
                      </div>
                      <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                        <h3 className="text-xl font-semibold mb-8 text-center">Yield Performance (Avg. % Increase)</h3>
                        <div className="h-64 flex items-end justify-between gap-4">
                          {[
                            { label: "Wheat", value: Number(settings['ag_yield_wheat'] || 18), color: "bg-secondary" },
                            { label: "Rice", value: Number(settings['ag_yield_rice'] || 22), color: "bg-secondary/80" },
                            { label: "Corn", value: Number(settings['ag_yield_corn'] || 25), color: "bg-secondary/60" },
                            { label: "Veg", value: Number(settings['ag_yield_veg'] || 30), color: "bg-secondary/40" },
                          ].map((bar, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-4">
                              <div className="relative w-full flex flex-col items-center justify-end h-full">
                                <motion.div
                                  initial={{ height: 0 }}
                                  whileInView={{ height: `${Math.min(bar.value * 2, 100)}%` }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 1, delay: i * 0.1 }}
                                  className={cn("w-full rounded-t-xl relative group", bar.color)}
                                >
                                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                    +{bar.value}%
                                  </div>
                                </motion.div>
                              </div>
                              <span className="text-xs text-white/60 font-medium uppercase tracking-wider">{bar.label}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-secondary" />
                            <span className="text-xs text-white/60">Lotus Agro Platform</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-white/20" />
                            <span className="text-xs text-white/60">Standard Practice</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-center"
                >
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-gradient-to-r from-secondary/30 to-primary/30 rounded-[2rem] blur-2xl" />
                    <div className="relative bg-white/60 backdrop-blur-2xl rounded-[2rem] p-12 border border-white/20 shadow-2xl">
                      <h2 className="text-4xl font-semibold text-text-main mb-6">Request a custom proposal</h2>
                      <p className="text-xl text-text-main/70 mb-8 max-w-2xl">
                        Get a detailed proposal with ROI projections, implementation plan, and pricing for your operation
                      </p>
                      <Link to="/contact" className="btn-primary inline-flex text-lg px-10 py-5">
                        Request Proposal
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
