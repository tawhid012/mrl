"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { Shield, TrendingUp, Users, BookOpen, Brain, HeartHandshake } from "lucide-react";

const REASONS = [
  {
    title: "26+ Years Leadership",
    description: "Decades of experience guiding teams and building sustainable communities.",
    icon: Shield,
    colSpan: "md:col-span-2",
  },
  {
    title: "Full-Time Trader",
    description: "Active market participant with real skin in the game.",
    icon: TrendingUp,
    colSpan: "md:col-span-1",
  },
  {
    title: "Practical Mentorship",
    description: "Real-world strategies, not theoretical fluff. Actionable advice.",
    icon: HeartHandshake,
    colSpan: "md:col-span-1",
  },
  {
    title: "Long-Term Learning",
    description: "Focus on fundamentals that outlast market cycles and hype.",
    icon: BookOpen,
    colSpan: "md:col-span-2",
  },
  {
    title: "Educational Approach",
    description: "Empowering you to make your own informed financial decisions.",
    icon: Brain,
    colSpan: "md:col-span-2",
  },
  {
    title: "Community Support",
    description: "A network of dedicated learners sharing a common goal.",
    icon: Users,
    colSpan: "md:col-span-1",
  },
];

export function WhyTrustMe() {
  return (
    <section className="relative py-24 w-full z-10">
      <div className="container mx-auto px-6 md:px-12">
        <FadeIn>
          <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-16 max-w-2xl">
            Why People Trust <span className="text-accent">My Approach</span>.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REASONS.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`group relative p-8 rounded-3xl bg-card border border-border backdrop-blur-md overflow-hidden ${reason.colSpan}`}
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <reason.icon className="w-10 h-10 text-accent mb-6" />
              
              <h3 className="font-sora text-xl font-bold text-white mb-3">{reason.title}</h3>
              <p className="font-inter text-sm text-white/60 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
