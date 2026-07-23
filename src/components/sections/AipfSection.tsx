"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";

export function AipfSection() {
  return (
    <section className="relative py-32 bg-[#090909] border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl text-center">
        
        <FadeIn>
          <p className="font-inter text-xs tracking-widest text-accent uppercase mb-8">
            Platform Partnership
          </p>
          <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-8">
            Currently working with <br className="hidden sm:block"/>
            <span className="text-white/30">AIPF.Finance.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="font-inter text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-12">
            AIPF.Finance is a digital finance ecosystem focused on cryptocurrency education, decentralized asset modules, and collaborative community portals. I partner with them to give individuals a vetted space to explore macro crypto cycles.
          </p>
        </FadeIn>

        <FadeIn delay={0.3} className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <Link href="/aipf">
            <button className="px-6 py-3.5 rounded-full border border-white/10 text-white text-xs font-semibold uppercase tracking-wider hover:bg-white/5 active:scale-[0.98] transition-all">
              Learn About AIPF
            </button>
          </Link>
          <a
            href="https://aipf.finance"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-white/90 active:scale-[0.98] transition-all"
          >
            Visit Referral Link
          </a>
        </FadeIn>

        <FadeIn delay={0.4} className="border-t border-white/5 pt-12 max-w-2xl mx-auto">
          <p className="font-inter text-xs text-zinc-500 leading-relaxed">
            <strong>Disclaimer:</strong> Cryptocurrency and digital asset markets involve significant risk. Participation in any program or platform should be based entirely on your own research. All educational content and consultations are not guarantees of financial return.
          </p>
        </FadeIn>

      </div>
    </section>
  );
}
