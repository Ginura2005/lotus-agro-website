import React, { useEffect, useState } from 'react';
import SEO from "../components/SEO";
import { motion } from 'motion/react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Briefcase, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Solution {
  id: string;
  title: string;
  industry: string;
  description: string;
  features: string[];
}

export default function Solutions() {
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    const fetchSolutions = async () => {
      try {
        const q = query(collection(db, 'solutions'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        setSolutions(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Solution)));
      } catch (err) {
        console.error("Error fetching solutions:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSolutions();
  }, []);

  const filteredSolutions = filter === 'all' ? solutions : solutions.filter(s => s.industry === filter);

  return (
    <div className="min-h-screen pt-20 pb-24 bg-[#F8FAF9]">
      <SEO
        title="Solutions Registry | Lotus Agro & Bio Trend Enterprise Solutions"
        description="Explore the Bio Trend Solutions Registry — a comprehensive database of Lotus Agro's microbial processing protocols, bio-fertilisers, and waste management systems tailored for Sri Lankan industry and agriculture."
        keywords="Lotus Agro solutions, Bio Trend Sri Lanka, biotrend registry, microbial solutions database, Sri Lanka biotech solutions, waste management protocols"
        path="/solutions"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biotrend.co" },
              { "@type": "ListItem", "position": 2, "name": "Solutions", "item": "https://biotrend.co/solutions" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Lotus Agro Solutions Registry",
            "description": "Comprehensive suite of advanced microbial products and processing protocols for agriculture and waste management.",
            "url": "https://biotrend.co/solutions"
          }
        ]}
      />
      {/* Hero Section */}
      <section className="relative py-24 mb-12 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-bg-light" />
        <div className="relative container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold uppercase tracking-widest text-xs mb-6">
              <Briefcase className="w-4 h-4" /> Enterprise Grade
            </div>
            <h1 className="text-5xl sm:text-6xl font-semibold text-text-main mb-6 leading-tight tracking-tight">
              Biotechnological <br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Solutions Registry</span>
            </h1>
            <p className="text-xl text-text-main/60 max-w-2xl mx-auto leading-relaxed">
              Explore our comprehensive suite of advanced microbial products and processing protocols, customized for modern agriculture and industrial waste management.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <div className="container-custom">
        {/* Filter */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-2 rounded-full shadow-sm flex flex-wrap gap-2 border border-primary/10">
            {['all', 'agriculture', 'waste_management', 'industrial'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                  filter === cat ? 'bg-primary text-white shadow-md' : 'text-text-main/60 hover:text-text-main hover:bg-bg-light'
                }`}
              >
                {cat.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
           <div className="flex justify-center items-center py-32">
             <Loader2 className="w-12 h-12 text-primary animate-spin" />
           </div>
        ) : filteredSolutions.length === 0 ? (
           <div className="text-center py-32 bg-white rounded-[2rem] border border-primary/5 shadow-xl">
             <Briefcase className="w-16 h-16 text-primary/20 mx-auto mb-4" />
             <h3 className="text-2xl font-bold text-text-main mb-2">No solutions found</h3>
             <p className="text-text-main/60">Check back later or contact us for custom developments.</p>
           </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredSolutions.map((sol, index) => (
              <motion.div
                key={sol.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-[2.5rem] blur-xl group-hover:blur-2xl transition-all duration-500" />
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-10 border border-white hover:border-secondary/30 transition-all duration-500 h-full shadow-lg flex flex-col">
                  <div className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider inline-block mb-6 w-max">
                    {sol.industry.replace('_', ' ')}
                  </div>
                  <h3 className="text-3xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors">{sol.title}</h3>
                  <p className="text-lg text-text-main/70 mb-8 leading-relaxed">
                    {sol.description}
                  </p>
                  
                  <div className="bg-bg-light/50 p-6 rounded-2xl mb-8 border border-primary/5">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-text-main/60 mb-4">Key Features</h4>
                    <ul className="space-y-3">
                      {(sol.features || []).map((feature, i) => (
                        <li key={i} className="flex gap-3 text-text-main/80 font-medium">
                          <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-4 flex gap-4">
                    <Link to="/contact" className="flex items-center gap-2 font-bold text-primary hover:text-secondary transition-colors group/link p-2">
                      Inquire about this
                      <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
