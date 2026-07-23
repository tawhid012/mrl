"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { PlayCircle } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "James Anderson",
    role: "Entrepreneur",
    quote: "Mehbubur doesn't just give you trades; he teaches you how to think. The discipline I've learned here changed my entire approach to business.",
    videoReady: true,
  },
  {
    name: "Sarah Jenkins",
    role: "Private Investor",
    quote: "The transparency is what sets this community apart. No hype, no false promises. Just solid fundamentals and realistic strategies.",
    videoReady: false,
  },
  {
    name: "David Chen",
    role: "Tech Executive",
    quote: "I've been in crypto since 2018, but the risk management frameworks taught here completely redefined my portfolio structure.",
    videoReady: true,
  },
  {
    name: "Elena Rodriguez",
    role: "Financial Analyst",
    quote: "A rare find in the digital finance space. Mehbubur's leadership style is empowering and incredibly grounded.",
    videoReady: false,
  },
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-20%", "10%"]);

  return (
    <section ref={containerRef} id="testimonials" className="relative py-32 w-full z-10 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-16">
        <FadeIn>
          <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Words from the <span className="text-accent">Community.</span>
          </h2>
        </FadeIn>
      </div>

      {/* Track 1 */}
      <motion.div style={{ x: x1 }} className="flex gap-6 w-max px-6 md:px-12 mb-6">
        {TESTIMONIALS.map((t, i) => (
          <div key={`t1-${i}`} className="w-[350px] md:w-[450px] p-8 rounded-3xl bg-card border border-border backdrop-blur-md flex flex-col justify-between shrink-0">
            <div>
              {t.videoReady && (
                <div className="w-full aspect-video bg-gradient-to-br from-white/10 to-transparent rounded-xl mb-6 flex items-center justify-center border border-white/5 relative group cursor-pointer overflow-hidden shadow-inner shadow-black/50">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                  
                  {/* Apple Style Glass Play Button */}
                  <div className="relative z-10 w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300 shadow-xl">
                    <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[14px] border-l-white border-b-8 border-b-transparent ml-1 shadow-2xl" />
                  </div>
                  
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              )}
              <p className="font-inter text-lg text-white/80 leading-relaxed mb-8">"{t.quote}"</p>
            </div>
            <div>
              <p className="font-sora font-semibold text-white">{t.name}</p>
              <p className="font-inter text-sm text-accent">{t.role}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Track 2 (Reverse) */}
      <motion.div style={{ x: x2 }} className="flex gap-6 w-max px-6 md:px-12">
        {/* Duplicating and reversing for visual variety */}
        {[...TESTIMONIALS].reverse().map((t, i) => (
          <div key={`t2-${i}`} className="w-[350px] md:w-[450px] p-8 rounded-3xl bg-card border border-border backdrop-blur-md flex flex-col justify-between shrink-0">
            <div>
              {!t.videoReady && (
                <p className="font-inter text-lg text-white/80 leading-relaxed mb-8">"{t.quote}"</p>
              )}
            </div>
            <div className="mt-auto">
              <p className="font-sora font-semibold text-white">{t.name}</p>
              <p className="font-inter text-sm text-accent">{t.role}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
