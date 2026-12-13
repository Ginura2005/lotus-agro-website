import { motion } from "motion/react";
import SEO from "../components/SEO";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { 
  Target, 
  Lightbulb, 
  Users, 
  Globe, 
  Award, 
  Leaf, 
  ArrowRight,
  CheckCircle2,
  ExternalLink
} from "lucide-react";
import { db } from "../firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  linkedinUrl?: string;
  order: number;
}

export default function About() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    const q = query(collection(db, "team"), orderBy("order", "asc"));
    const unsub = onSnapshot(q, (snap) => {
      setTeamMembers(snap.docs.map(d => ({ id: d.id, ...d.data() } as TeamMember)));
    });
    return () => unsub();
  }, []);
  return (
    <div className="min-h-screen pt-20">
      <SEO
        title="About Lotus Agro | Pioneering Microbial Biotechnology in Sri Lanka"
        description="Founded by CEO Harindu Perera, Lotus Agro (Bio Trend) is Sri Lanka's leading microbial biotechnology company — rebuilding soil health, eliminating waste toxicity, and enabling chemical-free agriculture across the island and beyond."
        keywords="Lotus Agro, Lotus Agro Sri Lanka, Harindu Perera CEO, biotrend, Bio Trend Sri Lanka, microbial biotechnology Sri Lanka, sustainable agriculture Sri Lanka"
        path="/about"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biotrend.co" },
              { "@type": "ListItem", "position": 2, "name": "About", "item": "https://biotrend.co/about" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "name": "About Lotus Agro",
            "url": "https://biotrend.co/about",
            "description": "Lotus Agro, founded by Harindu Perera, is a Sri Lanka biotechnology company building fourth-generation microbial solutions for agriculture, waste management, and industry.",
            "mainEntity": {
              "@type": "Organization",
              "name": "Lotus Agro",
              "alternateName": "Bio Trend",
              "url": "https://biotrend.co",
              "logo": "https://biotrend.co/logo.png",
              "foundingDate": "2022",
              "founder": {
                "@type": "Person",
                "name": "Harindu Perera",
                "jobTitle": "Chief Executive Officer",
                "url": "https://lk.linkedin.com/in/harindu-perera-475a00259",
                "sameAs": ["https://lk.linkedin.com/in/harindu-perera-475a00259"]
              },
              "description": "Pioneer in fourth-generation microbial biotechnology for sustainable agriculture, waste management and industrial applications in Sri Lanka.",
              "mission": "To rebuild Earth's biological systems through scalable microbial technology.",
              "sameAs": [
                "https://www.facebook.com/profile.php?id=61583455562472",
                "https://lk.linkedin.com/in/harindu-perera-475a00259"
              ]
            }
          }
        ]}
      />
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f9fff0] via-[#f0fff5] to-white" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/3 left-1/3 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
        />
        <div className="relative container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-xl border border-white/20 shadow-lg mb-8">
              <Leaf className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-primary">About Lotus Agro</span>
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-semibold text-text-main mb-8 leading-tight tracking-tight">
              Pioneering<br />
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                biological renewal
              </span>
            </h1>
            <p className="text-2xl text-text-main/60 leading-relaxed mb-12">
              We're building the future of sustainable agriculture and industrial biotechnology through advanced microbial science and systems thinking.
            </p>
            <Link to="/contact" className="btn-primary inline-flex text-lg px-10 py-5 group">
              Join Our Mission
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
              <div className="relative bg-gradient-to-br from-primary to-[#094A2E] rounded-[2rem] p-12 text-white overflow-hidden h-full">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
                </div>
                <div className="relative z-10">
                  <Target className="w-12 h-12 text-secondary mb-6" />
                  <h2 className="text-4xl font-semibold mb-6">Our Mission</h2>
                  <p className="text-xl text-white/80 leading-relaxed">
                    To restore Earth's biological systems through scientifically proven microbial technologies that eliminate chemical dependency, rebuild soil health, and create truly regenerative agricultural and industrial systems.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
              <div className="relative bg-gradient-to-br from-secondary to-[#6BA82F] rounded-[2rem] p-12 text-white overflow-hidden h-full">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
                </div>
                <div className="relative z-10">
                  <Lightbulb className="w-12 h-12 text-primary mb-6" />
                  <h2 className="text-4xl font-semibold mb-6">Our Vision</h2>
                  <p className="text-xl text-white/90 leading-relaxed">
                    A world where industrial-scale operations work in harmony with natural biological systems, creating abundance without depletion, and prosperity without pollution.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gradient-to-b from-white to-bg-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-text-main mb-6">Our core values</h2>
            <p className="text-xl text-text-main/60 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Science First", description: "Every solution backed by rigorous research, field trials, and proven results." },
              { icon: Users, title: "Partnership", description: "Success comes from working together with farmers, businesses, and communities." },
              { icon: Globe, title: "Planetary Health", description: "Decisions guided by long-term ecological impact and regenerative outcomes." },
              { icon: Award, title: "Excellence", description: "Uncompromising commitment to quality, performance, and continuous improvement." },
              { icon: Lightbulb, title: "Innovation", description: "Constantly pushing boundaries in biotechnology and systems design." },
              { icon: Leaf, title: "Transparency", description: "Open communication about our methods, results, and challenges." },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="relative bg-white/50 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-secondary/30 transition-all duration-500 h-full shadow-lg hover:shadow-2xl">
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-semibold text-text-main mb-3">{value.title}</h3>
                  <p className="text-text-main/60 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-text-main mb-6">Our journey</h2>
            <p className="text-xl text-text-main/60 max-w-2xl mx-auto">
              Over 15 years of research, development, and real-world impact
            </p>
          </motion.div>

          <div className="space-y-12">
            {[
              { year: "2011", title: "Foundation", description: "Research begins into microbial consortia for agricultural applications." },
              { year: "2014", title: "First Trials", description: "Successful field trials demonstrate 40% reduction in fertilizer needs." },
              { year: "2017", title: "Commercial Launch", description: "First commercial products deployed across 500 hectares." },
              { year: "2020", title: "Platform Expansion", description: "Development of waste management and industrial bioremediation solutions." },
              { year: "2023", title: "Global Scale", description: "Active operations across multiple continents, 2000+ hectares restored." },
              { year: "2026", title: "Fourth Generation", description: "Launch of advanced AI-optimized microbial platform with real-time monitoring." },
            ].map((milestone, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="relative pl-12 border-l-2 border-secondary/30 hover:border-secondary transition-colors"
              >
                <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-secondary ring-4 ring-white" />
                <div className="text-secondary font-semibold mb-2">{milestone.year}</div>
                <h3 className="text-2xl font-semibold text-text-main mb-2">{milestone.title}</h3>
                <p className="text-text-main/60 leading-relaxed">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#094A2E]" />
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
            <h2 className="text-5xl font-semibold text-white mb-6">Impact by the numbers</h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: "2,000+", label: "Hectares Restored" },
              { value: "15+", label: "Years Experience" },
              { value: "50+", label: "Research Partners" },
              { value: "92%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-bold text-secondary mb-2">{stat.value}</div>
                <div className="text-xl text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section — only shown when at least one member is added in Admin */}
      {teamMembers.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-xl border border-white/20 shadow-lg mb-8">
                <Users className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium text-primary">Our People</span>
              </div>
              <h2 className="text-5xl sm:text-6xl font-semibold text-text-main mb-6">The team behind Lotus Agro</h2>
              <p className="text-xl text-text-main/60 max-w-2xl mx-auto">
                The scientists, strategists, and innovators driving biological renewal.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="relative bg-white/60 backdrop-blur-xl rounded-[2rem] p-8 border border-white/20 hover:border-secondary/30 transition-all duration-500 shadow-lg hover:shadow-2xl h-full flex flex-col">
                    {/* Photo */}
                    <div className="mb-6">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-md"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display = 'none';
                            (e.currentTarget.nextSibling as HTMLElement).style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div
                        className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center"
                        style={{ display: member.photoUrl ? 'none' : 'flex' }}
                      >
                        <Users className="w-10 h-10 text-primary/40" />
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-text-main mb-1">{member.name}</h3>
                      <p className="text-primary font-medium text-sm mb-4">{member.role}</p>
                      {member.bio && (
                        <p className="text-text-main/60 text-sm leading-relaxed mb-6">{member.bio}</p>
                      )}
                    </div>

                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:gap-3 transition-all group/link mt-auto"
                      >
                        Connect on LinkedIn
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Leadership Section — always shown */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl font-semibold text-text-main mb-6">Our Leadership</h2>
              <div className="w-16 h-1 bg-secondary mb-8" />
              <h3 className="text-3xl font-semibold text-text-main mb-4">Harindu Perera</h3>
              <p className="text-xl text-primary font-medium mb-6">CEO, Lotus Agro</p>
              <p className="text-lg text-text-main/70 leading-relaxed mb-8">
                As the CEO of Lotus Agro, Harindu Perera spearheads our mission to pioneer biological renewal across Sri Lanka and beyond. With a deep commitment to sustainable agriculture, waste management, and biotechnology (Bio Trend), Harindu has driven the company's vision of replacing chemical dependency with advanced microbial solutions.
              </p>
              <a 
                href="https://www.linkedin.com/in/harindu-perera-475a00259/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all group"
              >
                Connect on LinkedIn
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-[2rem] blur-2xl" />
              <div className="relative bg-gradient-to-br from-bg-light to-white rounded-[2rem] p-12 border border-black/5 shadow-2xl flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                  <h4 className="text-2xl font-semibold text-text-main mb-2">Harindu Perera</h4>
                  <p className="text-text-main/60">Lotus Agro Sri Lanka</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-gradient-to-b from-bg-light to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-text-main mb-8 leading-tight">
              Ready to make a difference?
            </h2>
            <p className="text-xl text-text-main/60 mb-12 max-w-2xl mx-auto">
              Join us in building a more sustainable future through proven biological technologies.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="px-10 py-5 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all duration-300 shadow-2xl shadow-primary/20 hover:shadow-primary/30 text-lg">
                Partner With Us
              </Link>
              <Link to="/solutions" className="px-10 py-5 rounded-full bg-white/60 backdrop-blur-xl text-primary font-medium hover:bg-white/80 transition-all duration-300 border border-white/20 shadow-lg text-lg">
                Explore Solutions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
