import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImageReveal } from "@/components/ui/ImageReveal";

export const metadata: Metadata = {
  title: "Current Work",
  description: "What I do today. Full-time trading, mentorship, and AIPF.Finance.",
};

export default function CurrentWorkPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 md:pt-32 bg-[#FAF9F6] min-h-screen">
        
        {/* Header */}
        <div className="container-wide pb-16 md:pb-24 border-b border-[#ECE8E1]">
          <FadeIn>
            <p className="label mb-6">Current Work</p>
            <h1 className="font-display text-display font-semibold text-[#111111] leading-tight max-w-4xl">
              What I do
              <br />
              <em className="font-normal italic text-[#666]">today.</em>
            </h1>
          </FadeIn>
        </div>

        {/* Content */}
        <div className="container-wide py-16 md:py-32">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            
            {/* Copy side */}
            <div className="space-y-16 lg:pr-8">
              <FadeIn delay={0.1}>
                <h2 className="font-display text-3xl font-semibold text-[#111111] mb-6">
                  Full-Time Cryptocurrency Trading
                </h2>
                <p className="text-[#666] text-large font-light leading-relaxed">
                  Since 2023, I have been managing an active cryptocurrency portfolio on a full-time basis. My approach is grounded in macro analysis, technical charting, and disciplined risk management. I am not a day trader chasing short-term volatility — my focus is on identifying long-term trends and managing position risk accordingly.
                </p>
              </FadeIn>

              <FadeIn delay={0.15}>
                <h2 className="font-display text-3xl font-semibold text-[#111111] mb-6">
                  Education & Mentorship
                </h2>
                <p className="text-[#666] text-large font-light leading-relaxed">
                  I continue to offer private consultations focused on digital finance literacy. These are not investment advisory sessions — they are educational conversations designed to help individuals better understand the markets, manage risk, and make more informed decisions independently.
                </p>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h2 className="font-display text-3xl font-semibold text-[#111111] mb-6">
                  Platform Partnership: AIPF.Finance
                </h2>
                <p className="text-[#666] text-large font-light leading-relaxed mb-6">
                  I currently work with AIPF.Finance — a digital finance platform with a focus on cryptocurrency education and community engagement. My involvement centres on mentorship, outreach, and helping individuals access educational resources within the platform's ecosystem.
                </p>
                <Link
                  href="/aipf"
                  className="inline-flex items-center text-sm font-medium text-[#111111] border-b border-[#111111]/20 hover:border-[#C8A03B] hover:text-[#C8A03B] transition-colors pb-1"
                >
                  Learn more about AIPF →
                </Link>
              </FadeIn>
            </div>

            {/* Images side */}
            <div className="space-y-8">
              <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden">
                <ImageReveal>
                  <Image
                    src="/images/trader-office.png"
                    alt="Workspace"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </ImageReveal>
              </div>
              <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden">
                <ImageReveal delay={0.2}>
                  <Image
                    src="/images/international-speaker.png"
                    alt="Speaking at event"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </ImageReveal>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
