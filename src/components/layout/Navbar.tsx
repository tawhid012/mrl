"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useModal } from "@/context/ModalContext";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "About", href: "/about" },
  { label: "Journey", href: "/journey" },
  { label: "Education", href: "/education" },
  { label: "Insights", href: "/insights" },
  { label: "AIPF", href: "/aipf" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { openModal } = useModal();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => { setDrawerOpen(false); }, [pathname]);

  // Lock body when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-md border-b border-[#ECE8E1]"
            : "bg-transparent"
        )}
      >
        <div className="container-wide flex items-center justify-between h-16 md:h-20">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-display text-base md:text-lg font-semibold text-[#111111] tracking-wide hover:text-[#C8A03B] transition-colors z-10 leading-tight"
          >
            Mehbubur <span className="hidden sm:inline">Rahman </span>Laskar
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "text-sm transition-colors",
                  pathname === n.href
                    ? "text-[#C8A03B] font-medium"
                    : "text-[#666666] hover:text-[#111111]"
                )}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href="/current-work" className="text-sm text-[#666] hover:text-[#111] transition-colors">
              Current Work
            </Link>
            <button
              onClick={openModal}
              className="text-sm font-medium bg-[#111111] text-white px-5 py-2.5 rounded-full hover:bg-[#C8A03B] transition-colors duration-300"
            >
              Book a Call
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setDrawerOpen(!drawerOpen)}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
            className="lg:hidden flex flex-col gap-[5px] p-2 z-10"
          >
            <motion.span
              animate={drawerOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="block w-6 h-[1.5px] bg-[#111111]"
            />
            <motion.span
              animate={drawerOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="block w-4 h-[1.5px] bg-[#111111]"
            />
            <motion.span
              animate={drawerOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="block w-6 h-[1.5px] bg-[#111111]"
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed inset-0 z-30 bg-white flex flex-col pt-20 px-8 pb-10 lg:hidden"
          >
            <nav className="flex flex-col gap-2 flex-1" aria-label="Mobile navigation">
              {NAV.map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <Link
                    href={n.href}
                    className={cn(
                      "block py-4 font-display text-4xl font-semibold border-b border-[#ECE8E1] transition-colors",
                      pathname === n.href ? "text-[#C8A03B]" : "text-[#111111] hover:text-[#C8A03B]"
                    )}
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
              >
                <Link
                  href="/current-work"
                  className="block py-4 font-display text-4xl font-semibold border-b border-[#ECE8E1] text-[#111111] hover:text-[#C8A03B] transition-colors"
                >
                  Current Work
                </Link>
              </motion.div>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="mt-auto"
            >
              <button
                onClick={() => { setDrawerOpen(false); openModal(); }}
                className="w-full py-4 bg-[#111111] text-white font-medium rounded-full hover:bg-[#C8A03B] transition-colors text-sm"
              >
                Book a Consultation
              </button>
              <p className="text-center text-xs text-[#999] mt-4">
                Educational conversations. No pressure.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
