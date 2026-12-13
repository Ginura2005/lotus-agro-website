import { motion } from 'motion/react';
import SEO from "../components/SEO";
import { Link } from 'react-router';
import { Microscope, Activity, Workflow, Database, ArrowRight, Sparkles, Cpu, Network } from 'lucide-react';

export default function Technology() {
  return (
    <div className="min-h-screen pt-20">
      <SEO
        title="Bio Trend Technology | Lotus Agro's Microbial Science Platform"
        description="Explore the Bio Trend platform — Lotus Agro's fourth-generation microbial consortia technology built on 4+ years of R&D, 200+ strains, and 50+ field trials. The science behind healthier soils, cleaner water, and efficient waste processing."
        keywords="Bio Trend technology, biotrend, microbial consortia, soil biology Sri Lanka, microbial biotechnology, Lotus Agro technology, biofertilizer science"
        path="/technology"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://biotrend.co" },
              { "@type": "ListItem", "position": 2, "name": "Technology", "item": "https://biotrend.co/technology" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            "name": "Bio Trend Microbial Technology Platform",
            "headline": "Fourth-Generation Microbial Consortia for Sustainable Agriculture and Waste Management",
            "description": "The Bio Trend platform by Lotus Agro uses advanced microbial consortia — communities of 5-15 synergistic species — engineered through 4+ years of R&D and 50+ field trials in Sri Lanka to restore soil health, accelerate waste decomposition, and treat industrial water.",
            "author": {
              "@type": "Person",
              "name": "Harindu Perera",
              "jobTitle": "CEO, Lotus Agro",
              "url": "https://lk.linkedin.com/in/harindu-perera-475a00259"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Lotus Agro",
              "logo": "https://biotrend.co/logo.png"
            },
            "keywords": "microbial consortia, bio fertilizer, soil biology, industrial fermentation, sustainability",
            "url": "https://biotrend.co/technology"
          }
        ]}
      />
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B5D3A] via-[#0B5D3A] to-[#094A2E]"></div>

        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, rgba(141, 198, 63, 0.3) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(141, 198, 63, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px'
          }}></div>
        </div>

        {/* Floating Orbs */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#8dc63f]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#8dc63f]/10 rounded-full blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative inline-block mb-4">
              <div className="absolute inset-0 bg-secondary blur-3xl opacity-40 rounded-full scale-[1.4]" />
              <img
                src="/Bio%20Trend%20logo.png"
                alt="Bio Trend Logo"
                className="h-24 md:h-32 lg:h-40 w-auto relative z-10 object-contain mx-auto"
              />
            </div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-semibold mb-8 leading-tight tracking-tight mt-6">
              The science behind
              <br />
              <span className="text-[#8dc63f]">biological renewal</span>
            </h1>

            <p className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-12">
              Advanced microbial consortia engineered through decades of research in soil biology, industrial fermentation, and systems ecology.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-[#8dc63f] text-[#1A1A1A] font-medium hover:bg-[#8dc63f]/90 transition-all duration-300 shadow-2xl shadow-[#8dc63f]/20 hover:shadow-[#8dc63f]/40 text-lg"
            >
              Partner with us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Animated Ecosystem Diagram */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-semibold text-[#1A1A1A] mb-6">
                A living, adaptive system
              </h2>
              <p className="text-xl text-[#1A1A1A]/70 leading-relaxed mb-8">
                Unlike single-strain probiotics or generic compost teas, our advanced platform delivers targeted, stable, and scalable biological interventions.
              </p>
              <div className="space-y-6">
                {[
                  {
                    icon: Microscope,
                    title: 'Engineered Diversity',
                    description: 'Carefully selected microbial communities that work in harmony',
                  },
                  {
                    icon: Activity,
                    title: 'Environmental Resilience',
                    description: 'Proven efficacy across diverse soil types and climatic conditions',
                  },
                  {
                    icon: Database,
                    title: 'Scalable Production',
                    description: 'Industrial fermentation systems for consistent quality at scale',
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#0B5D3A]/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-[#0B5D3A]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-[#1A1A1A]/60">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Advanced SVG Diagram */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square max-w-lg mx-auto relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#8dc63f]/20 to-[#0B5D3A]/20 rounded-full blur-3xl"></div>

                <svg
                  viewBox="0 0 500 500"
                  className="w-full h-full relative"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0B5D3A" />
                      <stop offset="100%" stopColor="#8dc63f" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Outer rotating ring */}
                  <motion.circle
                    cx="250"
                    cy="250"
                    r="200"
                    fill="none"
                    stroke="url(#gradient1)"
                    strokeWidth="2"
                    strokeDasharray="12 8"
                    opacity="0.4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: 'center' }}
                  />

                  {/* Middle ring */}
                  <motion.circle
                    cx="250"
                    cy="250"
                    r="150"
                    fill="none"
                    stroke="#8dc63f"
                    strokeWidth="1.5"
                    strokeDasharray="8 6"
                    opacity="0.3"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: 'center' }}
                  />

                  {/* Inner ring */}
                  <motion.circle
                    cx="250"
                    cy="250"
                    r="100"
                    fill="none"
                    stroke="#0B5D3A"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    opacity="0.2"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: 'center' }}
                  />

                  {/* Central core */}
                  <circle cx="250" cy="250" r="60" fill="url(#gradient1)" opacity="0.2" />
                  <motion.circle
                    cx="250"
                    cy="250"
                    r="20"
                    fill="#8dc63f"
                    filter="url(#glow)"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />

                  {/* Orbital nodes - positioned at pentagon points */}
                  {[0, 72, 144, 216, 288].map((angle, index) => {
                    const radius = 160;
                    const x = 250 + radius * Math.cos((angle - 90) * Math.PI / 180);
                    const y = 250 + radius * Math.sin((angle - 90) * Math.PI / 180);

                    return (
                      <g key={index}>
                        {/* Connecting lines */}
                        <motion.line
                          x1="250"
                          y1="250"
                          x2={x}
                          y2={y}
                          stroke="#8dc63f"
                          strokeWidth="1"
                          opacity="0.3"
                          strokeDasharray="4 4"
                          animate={{
                            strokeDashoffset: [0, 8],
                            opacity: [0.2, 0.5, 0.2]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.2,
                          }}
                        />

                        {/* Outer nodes */}
                        <motion.circle
                          cx={x}
                          cy={y}
                          r="15"
                          fill="white"
                          stroke="#0B5D3A"
                          strokeWidth="2"
                          filter="url(#glow)"
                          animate={{
                            scale: [1, 1.15, 1],
                            opacity: [0.8, 1, 0.8]
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            delay: index * 0.3,
                          }}
                        />

                        {/* Inner dot */}
                        <circle
                          cx={x}
                          cy={y}
                          r="5"
                          fill="#0B5D3A"
                        />
                      </g>
                    );
                  })}

                  {/* Data flow particles */}
                  {[0, 72, 144, 216, 288].map((angle, index) => {
                    const radius = 160;
                    const x = 250 + radius * Math.cos((angle - 90) * Math.PI / 180);
                    const y = 250 + radius * Math.sin((angle - 90) * Math.PI / 180);

                    return (
                      <motion.circle
                        key={`particle-${index}`}
                        r="3"
                        fill="#8dc63f"
                        animate={{
                          cx: [250, x],
                          cy: [250, y],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.6,
                          ease: 'easeInOut',
                        }}
                      />
                    );
                  })}

                  {/* Labels */}
                  <text x="250" y="60" textAnchor="middle" fill="#0B5D3A" fontSize="16" fontWeight="600">
                    Soil Health
                  </text>
                  <text x="430" y="190" textAnchor="middle" fill="#0B5D3A" fontSize="16" fontWeight="600">
                    Plant Growth
                  </text>
                  <text x="380" y="415" textAnchor="middle" fill="#0B5D3A" fontSize="16" fontWeight="600">
                    Water Cycle
                  </text>
                  <text x="120" y="415" textAnchor="middle" fill="#0B5D3A" fontSize="16" fontWeight="600">
                    Microbiome
                  </text>
                  <text x="70" y="190" textAnchor="middle" fill="#0B5D3A" fontSize="16" fontWeight="600">
                    Nutrients
                  </text>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology Pillars */}
      <section className="py-32 bg-gradient-to-b from-[#f9fff0] to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-[#1A1A1A] mb-6">
              Built on solid foundations
            </h2>
            <p className="text-xl text-[#1A1A1A]/60 max-w-2xl mx-auto">
              Our platform integrates cutting-edge biotechnology with decades of ecological research
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Microscope,
                title: 'Microbial Science',
                description: 'Advanced strain selection and consortium engineering',
              },
              {
                icon: Workflow,
                title: 'Systems Biology',
                description: 'Understanding complex ecological interactions',
              },
              {
                icon: Cpu,
                title: 'Data Analytics',
                description: 'AI-driven optimization and monitoring',
              },
              {
                icon: Network,
                title: 'Industrial Scale',
                description: 'Proven fermentation and deployment systems',
              },
            ].map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#8dc63f]/30 to-[#0B5D3A]/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative bg-white/50 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-[#8dc63f]/30 transition-all duration-500 h-full shadow-lg hover:shadow-2xl">
                  <div className="w-14 h-14 rounded-2xl bg-[#0B5D3A] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <pillar.icon className="w-7 h-7 text-[#8dc63f]" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#1A1A1A] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-[#1A1A1A]/60 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Research & Development */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Large numbers display */}
              <div className="space-y-8">
                {[
                  { number: '4', label: 'Years of Research', color: 'from-[#0B5D3A] to-[#094A2E]' },
                  { number: '50+', label: 'Microbial Strains Analyzed', color: 'from-[#8dc63f] to-[#6BA82F]' },
                  { number: '50+', label: 'Field Trials Conducted', color: 'from-[#0B5D3A] to-[#8dc63f]' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-10 rounded-3xl blur-xl`}></div>
                    <div className="relative bg-white/50 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
                      <div className={`text-6xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                        {stat.number}
                      </div>
                      <div className="text-xl text-[#1A1A1A]/70">{stat.label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-semibold text-[#1A1A1A] mb-6">
                Continuous innovation
              </h2>
              <p className="text-xl text-[#1A1A1A]/70 leading-relaxed mb-8">
                Our R&D team constantly refines and expands our microbial platform, incorporating the latest discoveries in soil science, genomics, and ecological engineering.
              </p>
              <div className="space-y-4">
                {[
                  'Proprietary strain libraries maintained in optimal conditions',
                  'Advanced genomic sequencing for strain characterization',
                  'Controlled field trials across multiple climate zones',
                  'Partnership with leading agricultural research institutions',
                  'Continuous monitoring and performance optimization',
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#8dc63f] mt-2 flex-shrink-0"></div>
                    <span className="text-[#1A1A1A]/80">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B5D3A] to-[#094A2E]"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '48px 48px'
          }}></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl sm:text-6xl font-semibold text-white mb-8 leading-tight">
              Experience the difference
            </h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
              See how our platform can transform your operations with proven biological solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/solutions"
                className="px-10 py-5 rounded-full bg-[#8dc63f] text-[#1A1A1A] font-medium hover:bg-[#8dc63f]/90 transition-all duration-300 shadow-2xl shadow-[#8dc63f]/20 hover:shadow-[#8dc63f]/40 text-lg"
              >
                Explore Solutions
              </Link>
              <Link
                to="/contact"
                className="px-10 py-5 rounded-full bg-white/10 backdrop-blur-xl text-white font-medium hover:bg-white/20 transition-all duration-300 border border-white/20 text-lg"
              >
                Request Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}