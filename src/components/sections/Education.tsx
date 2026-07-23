"use client";

import { FadeIn } from "@/components/ui/FadeIn";

export function Education() {
  return (
    <section className="relative min-h-screen flex items-center bg-[#090909] py-24 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <FadeIn>
          <p className="font-inter text-xs tracking-widest text-accent uppercase mb-8">
            The Purpose
          </p>
          <h2 className="font-sora text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-16">
            Helping people <br />
            understand <span className="text-white/30">digital finance.</span>
          </h2>
        </FadeIn>

        <div className="space-y-16">
          <FadeIn delay={0.2} className="border-t border-white/5 pt-8">
            <h3 className="font-sora text-xl font-semibold text-white mb-4">Technical Literacy</h3>
            <p className="font-inter text-zinc-400 text-lg leading-relaxed max-w-2xl">
              Understanding the mechanics of blockchain, node structures, and market liquidity. We strip away the hype to focus purely on protocol fundamentals.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} className="border-t border-white/5 pt-8">
            <h3 className="font-sora text-xl font-semibold text-white mb-4">Strategic Execution</h3>
            <p className="font-inter text-zinc-400 text-lg leading-relaxed max-w-2xl">
              Risk architecture, position sizing, and technical analysis. Developing structured strategies to navigate market cycles safely.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} className="border-t border-white/5 pt-8">
            <h3 className="font-sora text-xl font-semibold text-white mb-4">Community Mentorship</h3>
            <p className="font-inter text-zinc-400 text-lg leading-relaxed max-w-2xl">
              A collaborative network of builders and traders focused on collective growth. Sharing raw market commentary and operational frameworks.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
