"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useModal } from "@/context/ModalContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowDown } from "lucide-react";

export function Hero() {
  const { openModal } = useModal();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#FAF9F6]">
      {/* Parallax content */}
      <motion.div style={{ y, opacity }} className="w-full flex flex-col items-center justify-center text-center container-wide pt-20 pb-16">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="label mb-10 md:mb-14"
        >
          Network Marketing Leader &nbsp;·&nbsp; Crypto Trader &nbsp;·&nbsp; Mentor
        </motion.p>

        {/* Manifesto headline — pure typography, no portrait here */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            className="font-display font-semibold text-hero text-[#111111] leading-[1.0]"
          >
            Knowledge
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
            className="font-display font-normal italic text-hero text-[#C8A03B] leading-[1.0]"
          >
            compounds.
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="font-display font-semibold text-hero text-[#111111] leading-[1.0]"
          >
            Relationships
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-12 md:mb-16">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="font-display font-normal italic text-hero text-[#C8A03B] leading-[1.0]"
          >
            do too.
          </motion.h1>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center gap-5"
        >
          <MagneticButton
            onClick={openModal}
            className="px-8 py-4 bg-[#111111] text-white text-sm font-medium rounded-full hover:bg-[#C8A03B] transition-colors duration-300 cursor-pointer min-h-[48px]"
          >
            Book a Consultation
          </MagneticButton>
          <a
            href="/about"
            className="text-sm text-[#666] hover:text-[#111] transition-colors min-h-[48px] flex items-center"
          >
            Read my story →
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ArrowDown size={16} className="text-[#999]" />
        </motion.div>
        <span className="text-xs text-[#999] tracking-[0.15em] uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
