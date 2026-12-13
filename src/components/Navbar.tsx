import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Menu, X } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/technology", label: "BioTrend" },
    { path: "/agriculture", label: "Agriculture" },
    { path: "/waste-management", label: "Waste Management" },
    { path: "/marketplace", label: "Marketplace" },
    { path: "/partner", label: "Partner" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-white/60 backdrop-blur-2xl shadow-[0_8px_32px_rgba(11,93,58,0.08)] border-b border-white/20"
          : "bg-transparent"
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center group relative">
            {/* Invisible placeholder to perfectly preserve the layout space */}
            <img 
              src="/logo.png" 
              alt="Lotus Agro Space Helper" 
              className={cn(
                "h-16 md:h-24 w-auto object-contain invisible",
                logoError ? "hidden" : "block"
              )}
            />

            {!(location.pathname === '/' && !isScrolled) && (
              <motion.div 
                layoutId="site-logo" 
                className="absolute inset-0 flex items-center justify-start gap-3"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-secondary blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
                  <img 
                    src="/logo.png" 
                    alt="Lotus Agro Logo" 
                    className={cn(
                      "h-16 md:h-24 w-auto object-contain relative z-10 transition-transform duration-300 group-hover:scale-105",
                      logoError ? "hidden" : "block"
                    )}
                    onError={() => setLogoError(true)}
                  />
                  {logoError && (
                    <Leaf className="w-9 h-9 text-primary relative z-10" />
                  )}
                </div>
                
                {logoError && (
                  <span className="text-2xl font-semibold text-primary tracking-tight">
                    LOTUS AGRO
                  </span>
                )}
              </motion.div>
            )}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  location.pathname === link.path
                    ? "bg-primary/10 text-primary"
                    : "text-text-main/70 hover:text-primary hover:bg-primary/5"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 px-6 py-2.5 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden text-primary p-2 rounded-lg hover:bg-primary/5 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/80 backdrop-blur-2xl border-t border-white/20 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "block px-4 py-3 rounded-xl text-sm font-medium transition-all",
                    location.pathname === link.path
                      ? "bg-primary/10 text-primary"
                      : "text-text-main/70 hover:bg-primary/5"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="block px-4 py-3 rounded-xl text-sm font-medium bg-primary text-white text-center mt-4"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}