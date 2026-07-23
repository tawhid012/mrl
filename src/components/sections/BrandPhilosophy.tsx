"use client";

import { FadeIn } from "@/components/ui/FadeIn";

export function BrandPhilosophy() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#090909] z-10 py-24 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <FadeIn className="text-center">
          <p className="font-inter text-xs tracking-widest text-accent uppercase mb-8">
            Philosophy
          </p>
          <h2 className="font-sora text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-[1.0] text-white">
            Knowledge <br className="sm:hidden" />
            before <br />
            <span className="text-white/30">Investment.</span>
          </h2>
        </FadeIn>
      </div>
    </section>
  );
}
