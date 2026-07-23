import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImageReveal } from "@/components/ui/ImageReveal";

export const metadata: Metadata = {
  title: "Journey",
  description: "The timeline of a career built on trust and education, from 2000 to today.",
};

const CHAPTERS = [
  {
    year: "2000",
    label: "Chapter One",
    title: "Network Marketing",
    text: "Entered the professional world through network marketing. Spent the following years learning how to build teams, develop leaders, and cultivate communities centered on shared goals. Before digital communication became ubiquitous, this required showing up in person and building trust the hard way.",
    image: "/images/mentor and educator.png",
  },
  {
    year: "2000–22",
    label: "Chapter Two",
    title: "Building Trust",
    text: "More than two decades of sustained work in network marketing. Developed a deep understanding of community dynamics, long-term relationship building, and the patience required for sustainable growth. These years laid the foundation for everything that followed.",
    image: "/images/international speaker.png",
  },
  {
    year: "2023",
    label: "Chapter Three",
    title: "The Pivot",
    text: "Made a deliberate decision to transition into full-time cryptocurrency trading. Applied the exact same principles of discipline, education, and long-term thinking to navigating digital asset markets. Recognizing the lack of honest education in the space, I began mentoring others.",
    image: "/images/trader office.png",
  },
];

export default function JourneyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 md:pt-32 bg-[#FAF9F6] min-h-screen">
        
        {/* Header */}
        <div className="container-wide pb-16 md:pb-24 border-b border-[#ECE8E1]">
          <FadeIn>
            <p className="label mb-6">Journey</p>
            <h1 className="font-display text-display font-semibold text-[#111111] leading-tight">
              The story
              <br />
              <em className="font-normal italic text-[#666]">in chapters.</em>
            </h1>
          </FadeIn>
        </div>

        {/* Timeline */}
        <div className="container-wide py-16 md:py-32 space-y-32 md:space-y-48">
          {CHAPTERS.map((chapter, i) => (
            <div key={chapter.year} className="relative">
              
              {/* Massive background year (Desktop only) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[20%] text-[clamp(8rem,20vw,24rem)] font-display font-bold text-black/[0.02] tracking-tighter pointer-events-none select-none z-0 hidden md:block">
                {chapter.year}
              </div>

              <div className={`relative z-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center ${i % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
                
                {/* Image */}
                <div className={i % 2 === 1 ? "lg:[direction:ltr]" : ""}>
                  <div className="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden bg-white shadow-2xl shadow-black/5">
                    <ImageReveal delay={0.1}>
                      <Image
                        src={chapter.image}
                        alt={`${chapter.title} era`}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </ImageReveal>
                  </div>
                </div>

                {/* Text */}
                <div className={i % 2 === 1 ? "lg:[direction:ltr]" : ""}>
                  <FadeIn delay={0.2}>
                    <p className="label mb-6">{chapter.label}</p>
                    <h2 className="font-display text-headline font-semibold text-[#111111] leading-tight mb-8">
                      {chapter.title}
                    </h2>
                    <div className="w-12 h-px bg-[#C8A03B] mb-8" />
                    <p className="text-[#666] text-large font-light leading-relaxed">
                      {chapter.text}
                    </p>
                  </FadeIn>
                </div>

              </div>
            </div>
          ))}

          {/* Today */}
          <div className="relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[20%] text-[clamp(8rem,20vw,24rem)] font-display font-bold text-black/[0.02] tracking-tighter pointer-events-none select-none z-0 hidden md:block">
              Today
            </div>
            
            <div className="relative z-10 max-w-4xl mx-auto text-center pt-16">
              <FadeIn>
                <p className="label mb-6">Present</p>
                <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-semibold text-[#111111] leading-tight mb-8">
                  Trader. Mentor.<br /><em className="font-normal italic text-[#666]">Builder.</em>
                </h2>
                <p className="text-[#666] text-large font-light leading-relaxed max-w-2xl mx-auto mb-12">
                  Currently managing an active cryptocurrency portfolio, continuing educational mentorship, and working with AIPF.Finance to explore digital finance opportunities for a global community.
                </p>
                <a href="/current-work" className="inline-flex items-center justify-center px-8 py-4 bg-[#111111] text-white font-medium rounded-full hover:bg-[#C8A03B] transition-colors duration-300">
                  View Current Work
                </a>
              </FadeIn>
            </div>
          </div>

        </div>

      </main>
      <Footer />
    </>
  );
}
