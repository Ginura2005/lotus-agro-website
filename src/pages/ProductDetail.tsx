import React, { useState, useEffect } from "react";
import SEO from "../components/SEO";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  CheckCircle2, 
  MessageSquare, 
  ShoppingCart, 
  ShieldCheck, 
  Droplets, 
  Sprout, 
  Clock,
  Package,
  ArrowRight,
  Loader2
} from "lucide-react";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { doc, getDoc, collection, query, limit, getDocs, where } from "firebase/firestore";

import { WHATSAPP_NUMBER } from "../siteConfig";
interface Product {
  id: string;
  name: string;
  tagline?: string;
  category: string;
  price: number;
  unit?: string;
  description: string;
  whatItDoes?: string[];
  howToUse?: { step: string; icon: any }[];
  whereToUse?: string[];
  safety?: string[];
  results?: { metric: string; value: string; description: string }[];
  image?: string;
}

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProduct({ id: docSnap.id, ...data } as Product);
          
          // Fetch suggested products from same category
          const q = query(
            collection(db, "products"), 
            where("category", "==", data.category),
            limit(4)
          );
          const querySnapshot = await getDocs(q);
          const suggested = querySnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as Product))
            .filter(p => p.id !== id)
            .slice(0, 3);
          setSuggestedProducts(suggested);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `products/${id}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-light">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-40 text-center">
        <h2 className="text-3xl font-semibold text-text-main mb-4">Product not found</h2>
        <Link to="/marketplace" className="text-primary hover:underline">Return to Marketplace</Link>
      </div>
    );
  }

  // Helper to ensure icons are mapped correctly if they come from DB as strings
  const getIcon = (iconName: string) => {
    const icons: any = { Droplets, Sprout, Clock };
    return icons[iconName] || Package;
  };

  return (
    <div className="min-h-screen pt-20">
      <SEO
        title={`Lotus Agro | ${product.name}`}
        description={product.description || `Buy ${product.name} at Lotus Agro Marketplace.`}
        image={product.image || "https://biotrend.co/Bio%20Trend%20logo.png"}
        path={`/product/${id}`}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biotrend.co" },
              { "@type": "ListItem", "position": 2, "name": "Marketplace", "item": "https://biotrend.co/marketplace" },
              { "@type": "ListItem", "position": 3, "name": product.name, "item": `https://biotrend.co/product/${product.id}` }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "description": product.description || product.tagline,
            "image": product.image || "https://biotrend.co/Bio%20Trend%20logo.png",
            "offers": {
              "@type": "Offer",
              "price": product.price,
              "priceCurrency": "LKR",
              "availability": "https://schema.org/InStock",
              "url": `https://biotrend.co/product/${product.id}`
            }
          }
        ]}
      />
      {/* Breadcrumb */}
      <section className="py-8 bg-white border-b border-primary/10">
        <div className="container-custom">
          <Link to="/marketplace" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
            <ArrowLeft className="w-4 h-4" />
            Back to Marketplace
          </Link>
        </div>
      </section>

      {/* Main Product Info */}
      <section className="py-20 bg-gradient-to-b from-white to-bg-light">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-primary/30 rounded-[2rem] blur-3xl" />
              <div className="relative aspect-square bg-white/60 backdrop-blur-2xl rounded-[2rem] border border-white/20 shadow-2xl flex items-center justify-center p-12 overflow-hidden">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                ) : (
                  <Package className="w-full h-full text-primary opacity-20" />
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 uppercase tracking-wider">
                {product.category}
              </div>
              <h1 className="text-5xl font-semibold text-text-main mb-4">{product.name}</h1>
              {product.tagline && <p className="text-2xl text-secondary font-medium mb-6">{product.tagline}</p>}
              
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-5xl font-bold text-primary">Rs.{product.price}</span>
                <span className="text-lg text-text-main/60">{product.unit || "/ unit"}</span>
              </div>

              <p className="text-lg text-text-main/70 leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=I want to buy ${product.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-accent text-white font-medium hover:bg-accent/90 transition-all shadow-lg"
                >
                  <MessageSquare className="w-5 h-5" />
                  Order via WhatsApp
                </a>
                <Link to="/contact" className="flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-lg">
                  <ShoppingCart className="w-5 h-5" />
                  Bulk Order
                </Link>
              </div>

              <div className="flex flex-wrap gap-4">
                {["100% Natural", "Certified Organic", "Fast Shipping"].map((tag, i) => (
                  <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-xl border border-white/20">
                    <CheckCircle2 className="w-4 h-4 text-secondary" />
                    <span className="text-sm font-medium text-text-main">{tag}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      {product.whatItDoes && product.whatItDoes.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="text-4xl font-semibold text-text-main mb-8">What it does</h2>
            <ul className="space-y-4">
              {product.whatItDoes.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex items-start gap-3 text-lg text-text-main/70"
                >
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Usage Section */}
      {product.howToUse && product.howToUse.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-bg-light to-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="text-4xl font-semibold text-text-main mb-12">How to use</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {product.howToUse.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                  <div className="relative bg-white/60 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 hover:border-secondary/30 transition-all duration-500 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                      {item.icon ? (
                        typeof item.icon === 'string' ? (
                          React.createElement(getIcon(item.icon), { className: "w-8 h-8 text-secondary" })
                        ) : (
                          <item.icon className="w-8 h-8 text-secondary" />
                        )
                      ) : (
                        <Package className="w-8 h-8 text-secondary" />
                      )}
                    </div>
                    <div className="text-6xl font-bold text-secondary/20 mb-4">{i + 1}</div>
                    <p className="text-lg text-text-main">{item.step}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Where to Use */}
      {product.whereToUse && product.whereToUse.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="text-4xl font-semibold text-text-main mb-8">Where to use</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {product.whereToUse.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-primary/5 border border-primary/10"
                >
                  <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
                  <span className="text-text-main">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Safety Section */}
      {product.safety && product.safety.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-bg-light to-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-8">
              <ShieldCheck className="w-8 h-8 text-secondary" />
              <h2 className="text-4xl font-semibold text-text-main">Safety information</h2>
            </div>
            <ul className="space-y-4">
              {product.safety.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex items-start gap-3 text-lg text-text-main/70"
                >
                  <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Expected Results */}
      {product.results && (Array.isArray(product.results) ? product.results.length > 0 : typeof product.results === 'string' && product.results.length > 0) && (
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <h2 className="text-4xl font-semibold text-text-main mb-12 text-center">Expected results</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {Array.isArray(product.results) ? product.results.map((result: any, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                  <div className="relative bg-white/60 backdrop-blur-2xl rounded-3xl p-10 border border-white/20 hover:border-secondary/30 transition-all duration-500 text-center">
                    <div className="text-6xl font-bold text-primary mb-4">{result.value}</div>
                    <div className="text-xl font-semibold text-text-main mb-2">{result.metric}</div>
                    <div className="text-sm text-text-main/60">{result.description}</div>
                  </div>
                </motion.div>
              )) : (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative group md:col-start-2"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                  <div className="relative bg-white/60 backdrop-blur-2xl rounded-3xl p-10 border border-white/20 hover:border-secondary/30 transition-all duration-500 text-center">
                    <div className="text-2xl font-bold text-primary mb-2">Key Result</div>
                    <div className="text-lg font-semibold text-text-main">{product.results as unknown as string}</div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Suggested Products */}
      {suggestedProducts.length > 0 && (
        <section className="py-20 bg-bg-light">
          <div className="container-custom">
            <h2 className="text-4xl font-semibold text-text-main mb-12">Suggested products</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {suggestedProducts.map((prod, i) => (
                <motion.div
                  key={prod.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                  <div className="relative bg-white/60 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 hover:border-secondary/30 transition-all duration-500 h-full shadow-xl flex flex-col">
                    <h3 className="text-2xl font-semibold text-text-main mb-2">{prod.name}</h3>
                    <p className="text-text-main/60 mb-4 line-clamp-2">{prod.description}</p>
                    <div className="text-2xl font-bold text-primary mb-6">Rs.{prod.price}</div>
                    <Link
                      to={`/product/${prod.id}`}
                      className="mt-auto flex items-center justify-between px-6 py-3 rounded-full bg-primary/10 text-primary font-medium hover:bg-primary hover:text-white transition-all group/link"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-semibold mb-6">Ready to order?</h2>
          <p className="text-xl text-white/80 mb-8">Get started with {product.name} today</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=I want to order ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 rounded-full bg-accent text-white font-medium hover:bg-accent/90 transition-all text-lg shadow-2xl"
            >
              Order via WhatsApp
            </a>
            <Link to="/contact" className="px-10 py-5 rounded-full bg-white/10 backdrop-blur-xl text-white font-medium hover:bg-white/20 transition-all duration-300 border border-white/20 text-lg">
              Request Bulk Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
