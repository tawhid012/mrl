import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImageReveal } from "@/components/ui/ImageReveal";

export const metadata: Metadata = {
  title: "About",
  description: "A career built on trust. Learn about Mehbubur Rahman Laskar's professional journey.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 md:pt-32 bg-[#FAF9F6] min-h-screen">
        
        {/* Header */}
        <div className="container-wide pb-16 md:pb-24 border-b border-[#ECE8E1]">
          <FadeIn>
            <p className="label mb-6">About</p>
            <h1 className="font-display text-display font-semibold text-[#111111] leading-tight max-w-4xl">
              A career built
              <br />
              <em className="font-normal italic text-[#666]">on trust.</em>
            </h1>
          </FadeIn>
        </div>

        {/* Content */}
        <div className="container-wide py-16 md:py-32">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
            
            {/* Left image stick */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="relative w-full aspect-[3/4] rounded-[32px] overflow-hidden">
                <ImageReveal>
                  <Image
                    src="/images/ceo-portrait.png"
                    alt="Mehbubur Rahman Laskar"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </ImageReveal>
              </div>
            </div>

            {/* Right text chapters */}
            <div className="lg:col-span-7 space-y-16 md:space-y-24">
              
              <FadeIn delay={0.1}>
                <h2 className="font-display text-3xl font-semibold text-[#111111] mb-6">
                  The Beginning
                </h2>
                <div className="space-y-6 text-[#666] text-large font-light leading-relaxed">
                  <p>
                    My professional journey began in 2000 when I entered the world of network marketing. At a time before social media, before constant digital communication, building a network meant showing up — consistently, personally, and with genuine intent.
                  </p>
                  <p>
                    Over more than two decades, I built teams, developed leaders, and cultivated communities across regions. The most important lesson from that era: long-term relationships, built on trust, are the only ones worth having.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.15}>
                <h2 className="font-display text-3xl font-semibold text-[#111111] mb-6">
                  The Shift
                </h2>
                <div className="space-y-6 text-[#666] text-large font-light leading-relaxed">
                  <p>
                    In 2023, I made a deliberate pivot. After witnessing the growing global conversation around digital assets and blockchain technology, I committed fully to understanding this emerging financial landscape — not to chase short-term gains, but to develop a genuine, long-term expertise.
                  </p>
                  <p>
                    Today, I manage an active cryptocurrency portfolio and apply the same principles that defined my earlier career: patience, risk awareness, emotional discipline, and a commitment to helping others navigate this space with clarity rather than hype.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h2 className="font-display text-3xl font-semibold text-[#111111] mb-8">
                  Core Philosophy
                </h2>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <span className="font-display text-2xl font-semibold text-[#C8A03B] shrink-0">01</span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#111111] mb-2">Education before action.</h3>
                      <p className="text-[#666] font-light leading-relaxed">Nobody should enter the digital asset space without first understanding it.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <span className="font-display text-2xl font-semibold text-[#C8A03B] shrink-0">02</span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#111111] mb-2">No unrealistic promises.</h3>
                      <p className="text-[#666] font-light leading-relaxed">Cryptocurrency markets involve significant risk. I never guarantee returns.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <span className="font-display text-2xl font-semibold text-[#C8A03B] shrink-0">03</span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#111111] mb-2">Human connection first.</h3>
                      <p className="text-[#666] font-light leading-relaxed">Technology changes. Relationships don't.</p>
                    </div>
                  </div>
                </div>
              </FadeIn>

            </div>
          </div>
        </div>

        {/* Closing full width image */}
        <div className="container-wide pb-24 md:pb-32">
          <FadeIn>
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[32px] overflow-hidden">
              <Image
                src="/images/trader-office.png"
                alt="Workspace"
                fill
                className="object-cover object-center"
                sizes="100vw"
              />
            </div>
            <p className="text-center text-xs text-[#999] mt-6 tracking-widest uppercase">
              The trading workspace
            </p>
          </FadeIn>
        </div>

      </main>
      <Footer />
    </>
  );
}
