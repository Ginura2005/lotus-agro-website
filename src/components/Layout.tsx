import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ReactGA from "react-ga4";

import { GA_MEASUREMENT_ID } from "../siteConfig";

// Initialize GA4 only when a measurement ID is configured
if (GA_MEASUREMENT_ID) ReactGA.initialize(GA_MEASUREMENT_ID);

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Track SPAs route changes
    if (GA_MEASUREMENT_ID) ReactGA.send({ hitType: "pageview", page: pathname });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
