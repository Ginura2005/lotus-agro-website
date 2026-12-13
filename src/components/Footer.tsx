import { useState } from "react";
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

import { CONTACT_EMAIL } from "../siteConfig";
// Facebook icon (inline SVG — no extra dependency needed)
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

// LinkedIn icon (inline SVG)
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-[#094A2E] text-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAgNGgtMnYyaDJ2LTJ6bTAtOGgydi0yaC0ydjJ6bS0yLTJoLTJ2Mmgydi0yem00IDB2LTJoLTJ2Mmgyem0wIDRoMnYtMmgtMnYyem0wIDRoLTJ2Mmgydi0yem0wIDRoMnYtMmgtMnYyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
      
      <div className="relative container-custom py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/logo.png" 
                alt="Lotus Agro Logo" 
                className={`h-20 md:h-28 w-auto object-contain bg-white/90 p-2 rounded-xl backdrop-blur-sm ${logoError ? 'hidden' : 'block'}`}
                onError={() => setLogoError(true)}
              />
              {logoError && (
                <>
                  <Leaf className="w-8 h-8 text-secondary" />
                  <span className="text-2xl font-semibold">LOTUS AGRO</span>
                </>
              )}
            </div>
            <p className="text-white/70 text-lg leading-relaxed max-w-md mb-6">
              Pioneering fourth-generation microbial technologies to rebuild Earth's biological systems at industrial scale.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=61583455562472"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Lotus Agro on Facebook"
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300"
              >
                <FacebookIcon className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://lk.linkedin.com/in/harindu-perera-475a00259"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Harindu Perera on LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300"
              >
                <LinkedInIcon className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {[
                { label: "About", to: "/about" },
                { label: "Technology", to: "/technology" },
                { label: "Solutions", to: "/solutions" },
                { label: "Contact", to: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-3">
              {[
                { label: "Agriculture", to: "/agriculture" },
                { label: "Waste Management", to: "/waste-management" },
                { label: "Marketplace", to: "/marketplace" },
                { label: "Partner With Us", to: "/partner" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Lotus Agro. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-white/60 hover:text-white transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}