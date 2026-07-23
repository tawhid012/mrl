"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImageReveal } from "@/components/ui/ImageReveal";

export function StoryTeaser() {
  return (
    <section className="bg-[#FAF9F6] section-py border-t border-[#ECE8E1]">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Image */}
          <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden">
            <ImageReveal>
              <Image
                src="/images/mentor and educator.png"
                alt="Mehbubur Rahman Laskar speaking and educating"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </ImageReveal>
          </div>

          {/* Copy */}
          <div className="flex flex-col justify-center">
            <FadeIn>
              <p className="label mb-6">The Journey</p>
              <blockquote className="font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-semibold text-[#111111] mb-8">
                “In an industry obsessed with speed, patience becomes your greatest asset. We do not chase trends; we build understanding.”
              </blockquote>
              <div className="w-12 h-px bg-[#C8A03B] mb-8" />
              <p className="text-[#666] text-large font-light mb-10 leading-relaxed max-w-lg">
                My transition from network marketing to full-time digital finance was not an accident. It was a deliberate evolution to bring disciplined, educational leadership to a space that often lacks both.
              </p>
              
              <Link 
                href="/about"
                className="inline-flex items-center text-sm font-medium text-[#111111] border-b border-[#111111]/20 hover:border-[#C8A03B] hover:text-[#C8A03B] transition-colors pb-1"
              >
                Read the full story →
              </Link>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
