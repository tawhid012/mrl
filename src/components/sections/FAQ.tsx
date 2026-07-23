"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "Do I need prior trading experience?",
    answer: "No. Our educational programs are designed to take you from foundational basics to advanced market analysis. However, a willingness to learn and maintain discipline is required.",
  },
  {
    question: "Do you provide trading signals?",
    answer: "No. We focus on education and mentorship. Our goal is to equip you with the knowledge to make your own informed decisions, rather than relying on others for signals.",
  },
  {
    question: "What is the primary focus of the mentorship?",
    answer: "We focus heavily on risk management, trading psychology, and understanding the core fundamentals of blockchain and digital assets.",
  },
  {
    question: "How do I join the community?",
    answer: "You can apply by booking a consultation below. We ensure that every member shares our values of long-term learning and responsible financial participation.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 w-full z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <FadeIn>
          <h2 className="font-sora text-3xl sm:text-4xl font-bold tracking-tight text-white mb-12 text-center">
            Frequently Asked <span className="text-accent">Questions.</span>
          </h2>
        </FadeIn>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div 
                className={`rounded-2xl border transition-colors duration-300 overflow-hidden bg-card/50 backdrop-blur-sm
                  ${openIndex === i ? "border-accent/50" : "border-border hover:border-white/20"}
                `}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl"
                >
                  <span className="font-sora font-semibold text-white pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="shrink-0"
                  >
                    <ChevronDown className="w-5 h-5 text-accent" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-5 pt-0">
                        <div className="w-full h-[1px] bg-white/10 mb-4" />
                        <p className="font-inter text-white/70 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
