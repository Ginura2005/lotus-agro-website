import { motion, AnimatePresence } from "motion/react";
import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Globe,
  TrendingDown,
  Target,
  BarChart3,
  Users,
  Leaf,
  CheckCircle2,
  MessageCircle
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useState, useEffect } from "react";

import { CONTACT_EMAIL, CONTACT_PHONE_E164 } from "../siteConfig";
export default function Home() {
  const [showLoading, setShowLoading] = useState(() => !sessionStorage.getItem("splashShown"));
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!showLoading) return;
    const timer = setTimeout(() => {
      setShowLoading(false);
      sessionStorage.setItem("splashShown", "1");
    }, 1200); // 1.2s — down from 2s for better LCP
    
    return () => clearTimeout(timer);
  }, [showLoading]);

  return (
    <div className="min-h-screen">
      <SEO
        title="Lotus Agro | Bio Trend Sri Lanka — Microbial AgriTech"
        description="Lotus Agro (Bio Trend) provides fourth-generation microbial biotechnology for Sri Lankan farmers and businesses — cutting fertiliser costs by 40–60%, increasing crop yields by 18–30%, and transforming waste into resources. Natural. Proven. Industrial-scale."
        keywords="biotrend, Bio Trend, Bio Trend Sri Lanka, Fertilizers Sri Lanka, organic fertilizer Sri Lanka, bio fertilizer, microbial fertilizer, Lotus Agro, Lotus Agro Sri Lanka, Harindu Perera, waste management Sri Lanka, regenerative agriculture"
        path="/"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Lotus Agro",
            "alternateName": "Bio Trend",
            "url": "https://biotrend.co",
            "description": "Fourth-generation microbial biotechnology for agriculture, waste management, and industrial cleaning in Sri Lanka.",
            "potentialAction": {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://biotrend.co/marketplace?search={search_term_string}"
              },
              "query-input": "required name=search_term_string"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Lotus Agro"
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Lotus Agro",
            "alternateName": ["Bio Trend", "BioTrend", "Bio Trend Sri Lanka"],
            "url": "https://biotrend.co",
            "logo": {
              "@type": "ImageObject",
              "url": "https://biotrend.co/logo.png",
              "width": 400,
              "height": 400
            },
            "image": "https://biotrend.co/Bio%20Trend%20logo.png",
            "description": "Lotus Agro manufactures fourth-generation microbial biotechnology products under the Bio Trend platform — bio-fertilisers, organic waste accelerators, wastewater biologicals, and eco-industrial cleaners. Founded in Sri Lanka by Harindu Perera.",
            "founder": {
              "@type": "Person",
              "name": "Harindu Perera",
              "jobTitle": "Chief Executive Officer",
              "url": "https://lk.linkedin.com/in/harindu-perera-475a00259",
              "sameAs": ["https://lk.linkedin.com/in/harindu-perera-475a00259"]
            },
            "foundingDate": "2022",
            "numberOfEmployees": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 50 },
            "areaServed": [
              { "@type": "Country", "name": "Sri Lanka" },
              { "@type": "Country", "name": "Worldwide" }
            ],
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "LK"
            },
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": CONTACT_PHONE_E164,
                "contactType": "customer service",
                "email": CONTACT_EMAIL,
                "areaServed": "LK",
                "availableLanguage": ["en", "si"],
                "contactOption": "HearingImpairedSupported"
              },
              {
                "@type": "ContactPoint",
                "telephone": CONTACT_PHONE_E164,
                "contactType": "sales",
                "contactOption": "TollFree"
              }
            ],
            "sameAs": [
              "https://www.facebook.com/profile.php?id=61583455562472",
              "https://lk.linkedin.com/in/harindu-perera-475a00259",
              "https://biotrend.co"
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Bio Trend Product Catalogue",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Bio Trend Agricultural Bio-Fertiliser" } },
                { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Organic Waste Decomposition Accelerator" } },
                { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Biological Wastewater Treatment System" } },
                { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Bio-Based Industrial Cleaner" } }
              ]
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Lotus Agro Navigation",
            "description": "Key pages on the Lotus Agro website",
            "itemListElement": [
              { "@type": "SiteLinksSearchBox", "potentialAction": { "@type": "SearchAction", "target": "https://biotrend.co/marketplace?search={search_term_string}", "query-input": "required name=search_term_string" } },
              { "@type": "ListItem", "position": 1, "name": "Agriculture Solutions", "url": "https://biotrend.co/agriculture" },
              { "@type": "ListItem", "position": 2, "name": "Waste Management", "url": "https://biotrend.co/waste-management" },
              { "@type": "ListItem", "position": 3, "name": "Bio Trend Technology", "url": "https://biotrend.co/technology" },
              { "@type": "ListItem", "position": 4, "name": "Marketplace", "url": "https://biotrend.co/marketplace" },
              { "@type": "ListItem", "position": 5, "name": "About Lotus Agro", "url": "https://biotrend.co/about" },
              { "@type": "ListItem", "position": 6, "name": "Contact Us", "url": "https://biotrend.co/contact" }
            ]
          }
        ]}
      />
      {/* Loading Screen */}
      <AnimatePresence>
        {showLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white overflow-hidden"
          >
            {/* Dynamic Background Gradients */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f9fff0] via-[#f0fff5] to-[#e8f8f0]" />
              <motion.div
                animate={{ x: [0, 100, 0], y: [0, -100, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"
              />
              <motion.div
                animate={{ x: [0, -100, 0], y: [0, 100, 0], scale: [1, 1.3, 1] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/4 right-1/4 w-[32rem] h-[32rem] bg-primary/20 rounded-full blur-3xl"
              />
            </div>

            {/* Logo for Loading Screen */}
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="relative mb-6">
                <img src="/logo.png" alt="Loading..." className="h-48 md:h-72 w-auto relative z-10 object-contain" />
              </div>
              <div className="text-2xl font-semibold text-primary tracking-widest uppercase mt-4">
                Loading
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            src="/Landing%20Page.mp4"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#f9fff0]/60 via-[#f0fff5]/60 to-[#e8f8f0]/60" />
        </div>

        <div className="relative z-10 container-custom py-20 text-center flex flex-col items-center">
          {/* Dynamic Centered Logo */}
          <div className="h-56 md:h-80 mb-8 flex items-center justify-center relative w-full">
            {!isScrolled && !showLoading && (
              <motion.div
                layoutId="site-logo"
                className="absolute flex flex-col items-center justify-center z-50"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-secondary blur-2xl opacity-15 rounded-full scale-[2]" />
                  <img
                    src="/logo.png"
                    alt="Lotus Agro Logo"
                    className="h-48 md:h-72 w-auto object-contain relative z-10"
                  />
                </div>
              </motion.div>
            )}
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-semibold text-text-main mb-6 leading-[1.05] tracking-tight"
          >
            Rebuilding Earth's<br />
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Biological Systems
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl text-text-main/60 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Advanced microbial technologies that restore depleted ecosystems and rebuild regenerative systems at industrial scale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/marketplace" className="btn-primary group">
              Explore Products
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/contact" className="btn-secondary group">
              <MessageCircle className="w-5 h-5" />
              Contact Us
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-primary/50"
            />
          </div>
        </motion.div>
      </section>

      {/* Value Strip (4 quick benefits) */}
      <section className="py-12 bg-white border-y border-primary/10">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: TrendingDown, label: "40-60% Input Reduction", description: "Lower operational costs" },
              { icon: ShieldCheck, label: "100% Natural & Safe", description: "Non-toxic formulations" },
              { icon: Zap, label: "Fast Results", description: "Visible impact in months" },
              { icon: Globe, label: "Proven Globally", description: "Tested in diverse climates" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-base font-semibold text-text-main mb-1">{stat.label}</p>
                <p className="text-xs text-text-main/40 uppercase tracking-wider">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section-padding bg-gradient-to-b from-white to-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-text-main mb-6">
              Solutions for every industry
            </h2>
            <p className="text-xl text-text-main/60 max-w-2xl mx-auto">
              Tailored microbial technologies for agriculture, waste management, and industrial applications
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "Agriculture",
                description: "For farmers and agribusinesses seeking sustainable, high-yield solutions",
                features: ["Soil regeneration", "Reduced chemical inputs", "Higher yields"],
                link: "/agriculture",
                gradient: "from-primary to-[#094A2E]"
              },
              {
                title: "Waste Management",
                description: "Transform organic waste into valuable resources at industrial scale",
                features: ["Organic waste processing", "Wastewater treatment", "Odor elimination"],
                link: "/waste-management",
                gradient: "from-secondary to-[#6BA82F]"
              },
              {
                title: "Industrial",
                description: "Clean manufacturing and remediation solutions for modern industry",
                features: ["Site remediation", "Water treatment", "Clean processes"],
                link: "/marketplace",
                gradient: "from-primary to-secondary"
              }
            ].map((sol, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative"
              >
                <div className={cn("absolute inset-0 bg-gradient-to-br rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-30 transition-all duration-500", sol.gradient)} />
                <div className="relative bg-white/50 backdrop-blur-2xl rounded-[2rem] p-10 border border-white/20 hover:border-secondary/30 transition-all duration-500 h-full shadow-xl">
                  <h3 className="text-3xl font-semibold text-text-main mb-4">{sol.title}</h3>
                  <p className="text-text-main/60 mb-6 leading-relaxed">{sol.description}</p>
                  <ul className="space-y-2 mb-8">
                    {sol.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-text-main/70">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to={sol.link} className="inline-flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all group/link">
                    Learn more
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Lotus Agro */}
      <section className="section-padding bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }} />
        </div>
        <div className="relative container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl sm:text-6xl font-semibold mb-6">Why Lotus Agro?</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Trusted by farmers, businesses, and industries worldwide
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Science-Backed", description: "4 years of research and field trials across multiple climates and soil types" },
              { icon: ShieldCheck, title: "100% Safe", description: "Natural microbial solutions with zero harmful chemicals or synthetic additives" },
              { icon: BarChart3, title: "Proven Results", description: "40-60% reduction in inputs with measurable yield improvements within months" },
              { icon: Users, title: "Expert Support", description: "Full technical guidance from implementation through ongoing optimization" },
              { icon: Leaf, title: "Sustainable", description: "Rebuilds ecosystems while improving profitability—not one at the expense of the other" },
              { icon: Sparkles, title: "Industry Leading", description: "Fourth-generation platform representing the cutting edge of microbial technology" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <item.icon className="w-10 h-10 text-secondary mb-4" />
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-text-main mb-6">
              Featured solutions
            </h2>
            <p className="text-xl text-text-main/60 max-w-2xl mx-auto">
              Our most popular products delivering proven results
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                name: "AgriBoost Pro",
                category: "Agriculture",
                benefit: "Restore soil health and boost yields naturally",
                results: "45% avg. input reduction",
                link: "/marketplace"
              },
              {
                name: "WasteAway Industrial",
                category: "Waste Management",
                benefit: "Process organic waste 85% faster",
                results: "12x processing speed",
                link: "/marketplace"
              },
              {
                name: "CleanFlow Systems",
                category: "Industrial",
                benefit: "Water treatment that actually works",
                results: "92% pollutant removal",
                link: "/marketplace"
              }
            ].map((prod, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                <div className="relative bg-white/50 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 hover:border-secondary/30 transition-all duration-500 h-full shadow-xl">
                  <div className="text-sm text-secondary font-medium mb-2">{prod.category}</div>
                  <h3 className="text-2xl font-semibold text-text-main mb-4">{prod.name}</h3>
                  <p className="text-text-main/60 mb-6 leading-relaxed">{prod.benefit}</p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                    <CheckCircle2 className="w-4 h-4" />
                    {prod.results}
                  </div>
                  <Link to={prod.link} className="flex items-center justify-between text-primary font-medium group/link">
                    View Product
                    <ArrowRight className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link to="/marketplace" className="btn-primary inline-flex">
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Results/Case Study */}
      <section className="section-padding bg-gradient-to-b from-bg-light to-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-text-main mb-6">
              Proven results
            </h2>
            <p className="text-xl text-text-main/60 max-w-2xl mx-auto">
              Real data from real operations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { value: "2,000+", label: "Hectares Restored" },
              { value: "47%", label: "Avg. Input Reduction" },
              { value: "15+", label: "Years Research" },
              { value: "92%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                <div className="relative bg-white/50 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 hover:border-secondary/30 transition-all duration-500 shadow-xl text-center">
                  <div className="text-5xl font-semibold text-primary mb-2">{stat.value}</div>
                  <div className="text-text-main/60">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-[2rem] blur-3xl" />
            <div className="relative bg-white/50 backdrop-blur-2xl rounded-[2rem] p-12 border border-white/20 shadow-2xl">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="text-secondary font-semibold mb-4 text-sm uppercase tracking-wider">Case Study</div>
                  <h3 className="text-3xl font-semibold text-text-main mb-6">
                    Anuradhapura Farm Collective: 500 Hectares Transformed
                  </h3>
                  <p className="text-lg text-text-main/70 leading-relaxed mb-6 italic">
                    "Within 8 months, we reduced fertilizer costs by 52% while seeing a 23% increase in crop yields. The soil health improvements are remarkable—earthworm populations have returned, and water retention has drastically improved."
                  </p>
                  <div className="text-text-main font-medium">
                    — Sunil Perera, Farm Cooperative Lead
                  </div>
                </div>
                <div className="space-y-6">
                  {[
                    { label: "Fertilizer Reduction", value: "52%" },
                    { label: "Yield Increase", value: "23%" },
                    { label: "Implementation Time", value: "8 months" },
                  ].map((metric, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-primary/5">
                      <span className="text-text-main/70">{metric.label}</span>
                      <span className="text-2xl font-semibold text-primary">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-[#094A2E]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAgNGgtMnYyaDJ2LTJ6bTAtOGgydi0yaC0ydjJ6bS0yLTJoLTJ2Mmgydi0yem00IDB2LTJoLTJ2Mmgyem0wIDRoMnYtMmgtMnYyem0wIDRoLTJ2Mmgydi0yem0wIDRoMnYtMmgtMnYyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />

        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-white mb-8 leading-tight">
              Ready to transform<br />your operations?
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
              Connect with our team to discuss how Lotus Agro can help you build more sustainable, profitable systems.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="px-10 py-5 rounded-full bg-secondary text-text-main font-medium hover:bg-secondary/90 transition-all duration-300 shadow-2xl shadow-secondary/20 hover:shadow-secondary/40 text-lg">
                Start a Conversation
              </Link>
              <Link to="/marketplace" className="px-10 py-5 rounded-full bg-white/10 backdrop-blur-xl text-white font-medium hover:bg-white/20 transition-all duration-300 border border-white/20 text-lg">
                Browse Products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
