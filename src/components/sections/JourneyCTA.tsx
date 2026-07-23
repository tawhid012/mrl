"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { useModal } from "@/context/ModalContext";

export function JourneyCTA() {
  const { openModal } = useModal();

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center bg-[#090909] z-10 py-24 overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl text-center">
        <FadeIn>
          <h2 className="font-sora text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-12">
            Let's build your <span className="text-white/30">journey.</span>
          </h2>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <button
            onClick={openModal}
            className="px-8 py-4 rounded-full bg-accent text-black font-semibold text-sm hover:bg-[#c29c2d] active:scale-[0.98] transition-all tracking-wider uppercase"
          >
            Book a Consultation
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
