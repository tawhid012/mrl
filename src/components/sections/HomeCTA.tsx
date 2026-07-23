"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useModal } from "@/context/ModalContext";

export function HomeCTA() {
  const { openModal } = useModal();

  return (
    <section className="bg-white section-py border-t border-[#ECE8E1] text-center">
      <div className="container-wide max-w-3xl">
        <FadeIn>
          <p className="label mb-8">Next Steps</p>
          <h2 className="font-display text-display font-semibold text-[#111111] leading-tight mb-6">
            A conversation
            <br />
            <em className="font-normal italic text-[#666]">starts here.</em>
          </h2>
          <p className="text-[#666] text-large font-light mb-12 max-w-xl mx-auto">
            I am available for private educational consultations regarding digital finance, trading psychology, and long-term portfolio thinking.
          </p>
          <MagneticButton
            onClick={openModal}
            className="px-10 py-5 bg-[#111111] text-white font-medium rounded-full hover:bg-[#C8A03B] transition-colors duration-300 min-h-[56px] text-base"
          >
            Schedule a Consultation
          </MagneticButton>
        </FadeIn>
      </div>
    </section>
  );
}
