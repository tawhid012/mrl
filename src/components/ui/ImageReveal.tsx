"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({ children, className = "", delay = 0 }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.1, delay, ease: [0.25, 0.1, 0.25, 1] }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
      {/* Curtain overlay that sweeps left */}
      <motion.div
        initial={{ scaleX: 1, originX: 0 }}
        animate={inView ? { scaleX: 0 } : {}}
        transition={{ duration: 0.9, delay: delay + 0.05, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-[#ECE8E1] origin-left z-10"
      />
    </div>
  );
}
