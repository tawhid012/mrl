"use client";

import { motion, useInView } from "framer-motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { useState, useRef, useEffect } from "react";

const WhatsAppIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const TelegramIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const InstagramIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = (props: any) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const SOCIALS = [
  { name: "WhatsApp", icon: WhatsAppIcon, color: "hover:bg-[#25D366]/20 hover:border-[#25D366]/50" },
  { name: "Telegram", icon: TelegramIcon, color: "hover:bg-[#0088cc]/20 hover:border-[#0088cc]/50" },
  { name: "Instagram", icon: InstagramIcon, color: "hover:bg-[#E1306C]/20 hover:border-[#E1306C]/50" },
  { name: "Facebook", icon: FacebookIcon, color: "hover:bg-[#1877F2]/20 hover:border-[#1877F2]/50" },
];

const Counter = ({ from, to, duration = 2, suffix = "" }: { from: number, to: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let start: number | null = null;
      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / (duration * 1000), 1);
        const ease = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(ease * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export function Community() {
  return (
    <section className="relative py-24 w-full z-10 overflow-hidden bg-[#050505]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <FadeIn>
          <h2 className="font-sora text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Join the <span className="text-accent">Network.</span>
          </h2>
          <p className="font-inter text-white/60 mb-16 max-w-lg mx-auto">
            Connect with like-minded individuals, share insights, and grow together in an environment built on mutual respect.
          </p>
        </FadeIn>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          <FadeIn delay={0.1} className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-sora text-3xl md:text-4xl font-bold text-white mb-2"><Counter from={0} to={1200} suffix="+" /></h3>
            <p className="font-inter text-sm text-white/50 uppercase tracking-widest">Members</p>
          </FadeIn>
          <FadeIn delay={0.2} className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-sora text-3xl md:text-4xl font-bold text-white mb-2"><Counter from={0} to={300} suffix="+" /></h3>
            <p className="font-inter text-sm text-white/50 uppercase tracking-widest">Sessions</p>
          </FadeIn>
          <FadeIn delay={0.3} className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-sora text-3xl md:text-4xl font-bold text-white mb-2"><Counter from={0} to={50} suffix="+" /></h3>
            <p className="font-inter text-sm text-white/50 uppercase tracking-widest">Mentees</p>
          </FadeIn>
          <FadeIn delay={0.4} className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="font-sora text-3xl md:text-4xl font-bold text-white mb-2"><Counter from={0} to={15} suffix="+" /></h3>
            <p className="font-inter text-sm text-white/50 uppercase tracking-widest">Countries</p>
          </FadeIn>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {SOCIALS.map((social, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group flex items-center gap-4 px-8 py-5 rounded-full bg-card border border-border backdrop-blur-md transition-all duration-300 ${social.color}`}
            >
              <social.icon className="w-6 h-6 text-white/70 group-hover:text-white transition-colors" />
              <span className="font-inter font-medium text-white/80 group-hover:text-white transition-colors">
                {social.name}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
