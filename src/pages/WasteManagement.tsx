import { useState, useEffect } from "react";
import SEO from "../components/SEO";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { 
  Trash2, 
  Droplets, 
  Factory, 
  CheckCircle2, 
  ArrowRight,
  TrendingDown,
  ShieldCheck,
  Zap,
  Globe
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export default function WasteManagement() {
  const [activeTab, setActiveTab] = useState<"organic" | "wastewater" | "industrial">("organic");
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const sQuery = query(collection(db, "site_settings"), where("category", "in", ["global", "waste_management"]));
        const snap = await getDocs(sQuery);
        const settingsMap: Record<string, string> = {};
        snap.docs.forEach(doc => { settingsMap[doc.id] = doc.data().value; });
        setSettings(settingsMap);
      } catch (err) {
        console.error("Failed to fetch settings for waste management", err);
      }
    };
    fetchSettings();
  }, []);

  const tabs = [
    { id: "organic", label: "Organic Waste", icon: Trash2 },
    { id: "wastewater", label: "Wastewater", icon: Droplets },
    { id: "industrial", label: "Industrial Cleaning", icon: Factory },
  ];

  const content = {
    organic: {
      problem: {
        title: "The organic waste crisis",
        description: "Millions of tons of organic waste end up in landfills, creating methane emissions, odor problems, and lost resource opportunities.",
        stats: [
          { label: "Global organic waste", value: settings['wm_org_global_waste'] || "1.3B tons" },
          { label: "Landfill methane", value: settings['wm_org_methane'] || "20%" },
          { label: "Processing cost", value: settings['wm_org_cost'] || "Rs. 2000/t" }
        ]
      },
      solution: {
        title: "Microbial waste transformation",
        description: "Our specialized microbial consortia accelerate decomposition by 12x while eliminating odors and producing nutrient-rich compost.",
        features: [
          "Process organic waste 85% faster than traditional composting",
          "Complete odor elimination through specialized bacteria",
          "Output: Premium soil amendment with high nutrient content",
          "Reduce methane emissions to near zero",
          "Scalable from small facilities to industrial operations"
        ]
      },
      results: {
        title: "Proven performance",
        metrics: [
          { label: "Processing Speed", value: settings['wm_org_speed'] || "12x", description: "Compared to traditional methods" },
          { label: "Volume Reduction", value: settings['wm_org_vol_reduction'] || "85%", description: "Final compost volume" },
          { label: "Revenue Generation", value: settings['wm_org_revenue'] || "Rs. 800/t", description: "From compost sales" }
        ]
      }
    },
    wastewater: {
      problem: {
        title: "Wastewater treatment challenges",
        description: "Conventional chemical treatment is expensive, generates sludge, and often fails to meet discharge standards.",
        stats: [
          { label: "Treatment cost", value: settings['wm_water_cost'] || "Rs. 15-25" },
          { label: "Sludge disposal", value: settings['wm_water_sludge_cost'] || "30% cost" },
          { label: "Energy consumption", value: settings['wm_water_energy'] || "High" }
        ]
      },
      solution: {
        title: "Biological water treatment",
        description: "Advanced microbial systems that break down pollutants naturally, reduce sludge by 70%, and meet discharge standards.",
        features: [
          "Removes 92% of organic pollutants and heavy metals",
          "Reduces sludge production by 70% versus chemical treatment",
          "Lower energy consumption and operational costs",
          "Meets or exceeds discharge standards consistently",
          "Nutrient recovery for reuse in agriculture"
        ]
      },
      results: {
        title: "Real-world results",
        metrics: [
          { label: "Pollutant Removal", value: settings['wm_water_removal'] || "92%", description: "Organic & heavy metals" },
          { label: "Cost Reduction", value: settings['wm_water_savings'] || "40%", description: "Vs. chemical treatment" },
          { label: "Sludge Reduction", value: settings['wm_water_sludge_red'] || "70%", description: "Less disposal needed" }
        ]
      }
    },
    industrial: {
      problem: {
        title: "Industrial cleaning toxicity",
        description: "Harsh chemical cleaners damage equipment, pose health risks, and create hazardous waste disposal problems.",
        stats: [
          { label: "Chemical cost", value: settings['wm_ind_chem_cost'] || "Rs. 500+" },
          { label: "Health incidents", value: settings['wm_ind_health'] || "Common" },
          { label: "Disposal fees", value: settings['wm_ind_disposal'] || "High" }
        ]
      },
      solution: {
        title: "Bio-based industrial cleaners",
        description: "Enzyme and microbial formulations that clean as effectively as chemicals without the toxicity or disposal issues.",
        features: [
          "Cleans as effectively as harsh chemicals without the toxicity",
          "Safe for workers—no PPE required for most applications",
          "Biodegradable formulations with no hazardous waste",
          "Works on oils, greases, organic residues, and more",
          "Extends equipment life by being gentler on surfaces"
        ]
      },
      results: {
        title: "Performance data",
        metrics: [
          { label: "Cleaning Efficacy", value: settings['wm_ind_efficacy'] || "95%", description: "Matches chemical cleaners" },
          { label: "Safety Incidents", value: settings['wm_ind_safety'] || "0", description: "Zero reported incidents" },
          { label: "Cost Savings", value: settings['wm_ind_savings'] || "35%", description: "Total cleaning budget" }
        ]
      }
    }
  }[activeTab];

  return (
    <div className="min-h-screen pt-20">
      <SEO
        title="Waste Management Solutions | Lotus Agro Bio Trend Sri Lanka"
        description="Lotus Agro's Bio Trend biologicals decompose organic waste 12× faster, remove 92% of wastewater pollutants, and replace toxic industrial cleaners with safe, biodegradable microbial alternatives. Serving Sri Lanka's hotels, farms, factories, and municipalities."
        keywords="waste management Sri Lanka, organic waste composting Sri Lanka, wastewater treatment biological, industrial cleaning eco-friendly, biotrend waste, Bio Trend Sri Lanka waste"
        path="/waste-management"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biotrend.co" },
              { "@type": "ListItem", "position": 2, "name": "Waste Management", "item": "https://biotrend.co/waste-management" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Waste Management Services",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "item": {
                  "@type": "Service",
                  "name": "Organic Waste Composting Accelerator",
                  "description": "Microbial consortia that decompose organic waste 12x faster than traditional composting, eliminate odours, and produce premium nutrient-rich compost.",
                  "serviceType": "Organic Waste Management",
                  "provider": { "@type": "Organization", "name": "Lotus Agro" },
                  "areaServed": { "@type": "Country", "name": "Sri Lanka" }
                }
              },
              {
                "@type": "ListItem",
                "position": 2,
                "item": {
                  "@type": "Service",
                  "name": "Biological Wastewater Treatment",
                  "description": "Microbial and enzyme systems that remove 92% of organic pollutants and heavy metals from wastewater, reducing sludge by 70% versus chemical treatment.",
                  "serviceType": "Wastewater Treatment",
                  "provider": { "@type": "Organization", "name": "Lotus Agro" },
                  "areaServed": { "@type": "Country", "name": "Sri Lanka" }
                }
              },
              {
                "@type": "ListItem",
                "position": 3,
                "item": {
                  "@type": "Service",
                  "name": "Bio-Based Industrial Cleaners",
                  "description": "Enzyme and microbial formulations that clean oils, greases, and organic residues with 95% efficacy — fully biodegradable and worker-safe.",
                  "serviceType": "Industrial Cleaning",
                  "provider": { "@type": "Organization", "name": "Lotus Agro" },
                  "areaServed": { "@type": "Country", "name": "Sri Lanka" }
                }
              }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "How much faster is Lotus Agro's composting versus traditional methods?",
                "acceptedAnswer": { "@type": "Answer", "text": "Lotus Agro's organic waste decomposition accelerator processes organic waste 12 times faster than traditional composting, with 85% volume reduction and complete odour elimination." }
              },
              {
                "@type": "Question",
                "name": "Can Lotus Agro's biological system replace chemical wastewater treatment?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. The biological system removes 92% of organic pollutants and heavy metals, reduces sludge by 70%, and costs 40% less than equivalent chemical treatment programmes while meeting regulatory discharge standards." }
              },
              {
                "@type": "Question",
                "name": "Are the industrial cleaners safe for workers?",
                "acceptedAnswer": { "@type": "Answer", "text": "Yes. Bio Trend industrial cleaners are enzyme-based and fully biodegradable. No PPE is required for most applications, and zero safety incidents have been reported in field deployments." }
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
          className="absolute top-1/3 left-1/3 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
        />
        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-semibold text-text-main mb-8 leading-tight tracking-tight">
              Waste into<br />
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                valuable resources
              </span>
            </h1>
            <p className="text-2xl text-text-main/60 max-w-3xl mx-auto leading-relaxed">
              Advanced microbial solutions for organic waste, wastewater, and industrial cleaning
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tab Switcher */}
      <section className="py-12 bg-white sticky top-20 z-40 border-b border-primary/10">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="bg-[#F3F5F4] p-2 rounded-full grid grid-cols-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex flex-col sm:flex-row items-center justify-center gap-2 px-4 py-4 rounded-full font-medium transition-all duration-300",
                  activeTab === tab.id ? "bg-primary text-white shadow-lg" : "text-text-main/60 hover:text-text-main"
                )}
              >
                <tab.icon className="w-5 h-5" />
                <span className="text-sm sm:text-base">{tab.label}</span>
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
          {/* Problem Section */}
          <section className="py-20 bg-gradient-to-b from-white to-bg-light">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <div className="text-sm text-secondary font-semibold mb-4 uppercase tracking-wider">The Problem</div>
                  <h2 className="text-5xl font-semibold text-text-main mb-6">{content.problem.title}</h2>
                  <p className="text-xl text-text-main/70 leading-relaxed">
                    {content.problem.description}
                  </p>
                </div>
                <div className="space-y-6">
                  {content.problem.stats.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-lg"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-text-main/60">{stat.label}</span>
                        <span className="text-2xl font-bold text-primary">{stat.value}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Solution Section */}
          <section className="py-20 bg-white">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1">
                  <ul className="space-y-4">
                    {content.solution.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-lg text-text-main/70">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div className="order-1 lg:order-2">
                  <div className="text-sm text-secondary font-semibold mb-4 uppercase tracking-wider">The Solution</div>
                  <h2 className="text-5xl font-semibold text-text-main mb-6">{content.solution.title}</h2>
                  <p className="text-xl text-text-main/70 leading-relaxed">
                    {content.solution.description}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Results Section */}
          <section className="py-20 bg-gradient-to-b from-bg-light to-white">
            <div className="container-custom">
              <div className="text-center mb-16">
                <div className="text-sm text-secondary font-semibold mb-4 uppercase tracking-wider">The Results</div>
                <h2 className="text-5xl font-semibold text-text-main mb-6">{content.results.title}</h2>
              </div>
              <div className="grid lg:grid-cols-3 gap-8">
                {content.results.metrics.map((metric, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                    <div className="relative bg-white/60 backdrop-blur-2xl rounded-3xl p-10 border border-white/20 hover:border-secondary/30 transition-all duration-500 shadow-xl text-center h-full">
                      <div className="text-6xl font-bold text-primary mb-4">{metric.value}</div>
                      <div className="text-xl font-semibold text-text-main mb-2">{metric.label}</div>
                      <div className="text-sm text-text-main/60">{metric.description}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-primary text-white">
            <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
              <h2 className="text-4xl sm:text-5xl font-semibold mb-6">Ready to transform your waste operations?</h2>
              <p className="text-xl text-white/80 mb-8">Get a custom solution designed for your facility and waste profile</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="px-10 py-5 rounded-full bg-secondary text-text-main font-medium hover:bg-secondary/90 transition-all duration-300 shadow-2xl shadow-secondary/20 text-lg">
                  Request Consultation
                </Link>
                <Link to="/marketplace" className="px-10 py-5 rounded-full bg-white/10 backdrop-blur-xl text-white font-medium hover:bg-white/20 transition-all duration-300 border border-white/20 text-lg">
                  View Products
                </Link>
              </div>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
