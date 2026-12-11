import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BackToTop } from "./BackToTop";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Toaster } from "../ui/sonner";

/**
 * Site chrome: signboard navbar, page outlet with a soft transition,
 * footer, back-to-top, floating WhatsApp button and the toaster.
 */
export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
