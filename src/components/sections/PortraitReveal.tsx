"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImageReveal } from "@/components/ui/ImageReveal";

export function PortraitReveal() {
  return (
    <section className="bg-white section-py border-t border-[#ECE8E1] overflow-hidden">
      <div className="container-wide">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left: Introduction Copy */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <FadeIn delay={0.1}>
              <p className="label mb-6">Introduction</p>
              <h2 className="font-display text-headline font-semibold text-[#111111] leading-tight mb-8">
                Building trust is not a strategy.
                <br />
                <em className="font-normal italic text-[#666]">It is the foundation.</em>
              </h2>
              <div className="space-y-6 text-[#666] text-large font-light">
                <p>
                  Since 2000, my work has been defined by one core principle: long-term thinking. Whether building expansive network marketing teams over two decades or managing a disciplined cryptocurrency portfolio today, the approach remains the same.
                </p>
                <p>
                  I believe in education before investment, risk management before profit, and most importantly, human connection before transactions.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right: Editorial Portrait */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative">
            <div className="relative w-full aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] max-w-2xl mx-auto rounded-[32px] overflow-hidden">
              <ImageReveal>
                <Image
                  src="/images/ceo-portrait.png"
                  alt="Mehbubur Rahman Laskar"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </ImageReveal>
            </div>
            
            {/* Floating context label */}
            <FadeIn delay={0.6} y={10} className="absolute -bottom-6 lg:bottom-12 -left-4 lg:-left-12 bg-white rounded-2xl p-5 shadow-2xl shadow-black/5 border border-[#ECE8E1]">
              <p className="font-display text-lg font-semibold text-[#111111] mb-1">Since 2000</p>
              <p className="text-xs text-[#666]">Two decades of leadership.</p>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
