"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useModal } from "@/context/ModalContext";

const NAV_LINKS = [
  { name: "Insights", href: "/insights" },
  { name: "AIPF", href: "/aipf" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { openModal } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        isScrolled ? "py-4 bg-[#090909]/80 backdrop-blur-xl border-b border-white/5" : "py-6 bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-sora text-xl font-bold tracking-widest text-white z-10 hover:opacity-80 transition-opacity">
          MRL.
        </Link>

        {/* Center Nav - Desktop */}
        <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-8 px-6 py-2.5 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-inter text-xs font-medium text-white/50 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Nav */}
        <div className="z-10">
          <button
            onClick={openModal}
            className="font-inter text-xs font-semibold text-accent hover:text-white border border-accent/20 hover:border-white/20 bg-accent/5 hover:bg-white/5 px-5 py-2 rounded-full transition-all duration-300"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
