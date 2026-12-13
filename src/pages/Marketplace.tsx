import { useState, useEffect } from "react";
import SEO from "../components/SEO";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  Search, 
  Sprout, 
  Trash2, 
  Factory, 
  CheckCircle2, 
  ArrowRight,
  Loader2
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

import { CONTACT_EMAIL, CONTACT_PHONE_E164 } from "../siteConfig";
interface Product {
  id: string;
  name: string;
  category: string;
  scale?: string;
  tagline: string;
  price: string | number;
  unit?: string;
  badge?: string | null;
  benefits: string[];
  description?: string;
}

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeScale, setActiveScale] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: "all", label: "All Industries", icon: null },
    { id: "agriculture", label: "Agriculture", icon: Sprout },
    { id: "waste", label: "Waste Management", icon: Trash2 },
    { id: "industrial", label: "Industrial", icon: Factory },
  ];

  const scales = [
    { id: "all", label: "All Scales" },
    { id: "home", label: "Home / Garden" },
    { id: "farm", label: "Farm / Commercial" },
    { id: "industrial", label: "Industrial / Large Scale" },
  ];

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedProducts = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name,
          category: data.category,
          scale: data.scale || "farm",
          tagline: data.description ? data.description.substring(0, 60) + "..." : "",
          price: typeof data.price === 'number' ? `Rs. ${data.price.toLocaleString()}` : data.price,
          unit: data.unit || "",
          badge: data.badge || null,
          benefits: data.benefits || [],
          description: data.description
        } as Product;
      });

      setProducts(fetchedProducts);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "products");
      setProducts([]);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesScale = activeScale === "all" || p.scale === activeScale;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesScale && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-20">
      <SEO
        title="Lotus Agro Marketplace | Buy Bio Trend Microbial Products Sri Lanka"
        description="Browse and buy Lotus Agro's Bio Trend natural microbial products online — bio-fertilisers, organic waste accelerators, wastewater biologicals, and eco-friendly industrial cleaners. Priced in Sri Lankan Rupees (LKR). Fast dispatch."
        keywords="buy organic fertilizer Sri Lanka, bio fertilizer online Sri Lanka, lotus agro marketplace, biotrend products, microbial fertilizer buy, organic waste solution buy Sri Lanka"
        path="/marketplace"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biotrend.co" },
              { "@type": "ListItem", "position": 2, "name": "Marketplace", "item": "https://biotrend.co/marketplace" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "Store",
            "name": "Lotus Agro Marketplace",
            "description": "Official online store for Bio Trend microbial products — bio-fertilisers, waste management solutions, and industrial cleaners manufactured in Sri Lanka.",
            "url": "https://biotrend.co/marketplace",
            "image": "https://biotrend.co/logo.png",
            "priceRange": "LKR",
            "currenciesAccepted": "LKR",
            "paymentAccepted": "Bank Transfer, WhatsApp Order",
            "telephone": CONTACT_PHONE_E164,
            "email": CONTACT_EMAIL,
            "address": { "@type": "PostalAddress", "addressCountry": "LK" },
            "parentOrganization": { "@type": "Organization", "name": "Lotus Agro" }
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Bio Trend Product Catalogue",
            "description": "All Lotus Agro Bio Trend microbial products available for purchase",
            "itemListElement": filteredProducts.map((p, i) => ({
              "@type": "ListItem",
              "position": i + 1,
              "item": {
                "@type": "Product",
                "name": p.name,
                "description": p.description ?? p.tagline,
                "url": `https://biotrend.co/product/${p.id}`,
                "brand": { "@type": "Brand", "name": "Bio Trend" },
                "manufacturer": { "@type": "Organization", "name": "Lotus Agro" },
                "category": p.category,
                "offers": {
                  "@type": "Offer",
                  "priceCurrency": "LKR",
                  "price": typeof p.price === 'string' ? p.price.replace(/[^0-9.]/g, '') : p.price,
                  "availability": "https://schema.org/InStock",
                  "url": `https://biotrend.co/product/${p.id}`,
                  "seller": { "@type": "Organization", "name": "Lotus Agro" }
                }
              }
            }))
          }
        ]}
      />
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f9fff0] via-[#f0fff5] to-[#e8f8f0]" />
        <div className="relative container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-text-main mb-6 leading-tight tracking-tight">
              Browse our<br />
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                product range
              </span>
            </h1>
            <p className="text-xl text-text-main/60 max-w-2xl mx-auto">
              Natural microbial solutions for every application
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-text-main/40" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-5 rounded-full bg-white/60 backdrop-blur-xl border-2 border-white/20 focus:border-secondary focus:outline-none transition-all text-lg shadow-lg"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid Section */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="sticky top-32 space-y-10">
                <div>
                  <h3 className="text-sm font-bold text-text-main uppercase tracking-wider mb-6">Industry</h3>
                  <div className="flex flex-col gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-2xl font-medium transition-all text-left",
                          activeCategory === cat.id
                            ? "bg-primary text-white shadow-md"
                            : "text-text-main/60 hover:bg-[#F3F5F4]"
                        )}
                      >
                        {cat.icon && <cat.icon className="w-4 h-4" />}
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-text-main uppercase tracking-wider mb-6">Scale</h3>
                  <div className="flex flex-col gap-2">
                    {scales.map((scale) => (
                      <button
                        key={scale.id}
                        onClick={() => setActiveScale(scale.id)}
                        className={cn(
                          "px-4 py-3 rounded-2xl font-medium transition-all text-left",
                          activeScale === scale.id
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "text-text-main/60 hover:bg-[#F3F5F4]"
                        )}
                      >
                        {scale.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-bg-light border border-primary/10">
                  <h4 className="font-semibold text-text-main mb-2">Need a custom solution?</h4>
                  <p className="text-sm text-text-main/60 mb-4">We offer tailored formulations for large scale projects.</p>
                  <Link to="/contact" className="text-sm font-bold text-primary hover:underline">
                    Inquire Now →
                  </Link>
                </div>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              {loading ? (
                <div className="flex items-center justify-center py-40">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-8">
                  {filteredProducts.map((prod, i) => (
                    <motion.div
                      key={prod.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className="group relative"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                      <div className="relative bg-white/60 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 hover:border-secondary/30 transition-all duration-500 h-full shadow-xl flex flex-col">
                        {prod.badge && (
                          <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-secondary text-text-main text-xs font-semibold">
                            {prod.badge}
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="text-xs text-secondary font-bold uppercase tracking-widest mb-2">{prod.category}</div>
                          <h3 className="text-2xl font-semibold text-text-main mb-2">{prod.name}</h3>
                          <p className="text-sm text-text-main/60 mb-4 line-clamp-2">{prod.tagline}</p>
                          <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-3xl font-bold text-primary">{prod.price}</span>
                            <span className="text-sm text-text-main/60">{prod.unit}</span>
                          </div>
                          <ul className="space-y-2 mb-6">
                            {prod.benefits.map((benefit, j) => (
                              <li key={j} className="flex items-start gap-2 text-sm text-text-main/70">
                                <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Link
                          to={`/product/${prod.id}`}
                          className="flex items-center justify-between px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all group/link"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {!loading && filteredProducts.length === 0 && (
                <div className="text-center py-20">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-2xl font-semibold text-text-main mb-2">No products found</h3>
                  <p className="text-text-main/60">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Expert Support CTA */}
      <section className="py-20 bg-gradient-to-b from-white to-bg-light">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-semibold text-text-main mb-6">Need help choosing?</h2>
          <p className="text-xl text-text-main/70 mb-8">Our team can recommend the perfect solution for your specific needs</p>
          <Link to="/contact" className="btn-primary inline-flex text-lg px-10 py-5">
            Contact Our Experts
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
