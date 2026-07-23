import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/ui/FadeIn";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "AIPF.Finance",
  description: "Information about AIPF.Finance and the community ecosystem.",
};

const AIPF_REFERRAL_LINK = "https://aipf.finance"; // [PLACEHOLDER]

export default function AIPFPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 md:pt-32 bg-[#FAF9F6] min-h-screen">
        
        {/* Header */}
        <div className="container-wide pb-16 md:pb-24 border-b border-[#ECE8E1]">
          <FadeIn>
            <p className="label mb-6">AIPF.Finance</p>
            <h1 className="font-display text-display font-semibold text-[#111111] leading-tight max-w-4xl">
              Education & Community
              <br />
              <em className="font-normal italic text-[#666]">in digital finance.</em>
            </h1>
          </FadeIn>
        </div>

        {/* Content */}
        <div className="container-wide py-16 md:py-32">
          <div className="max-w-4xl mx-auto space-y-16">
            
            <FadeIn>
              <h2 className="font-display text-3xl font-semibold text-[#111111] mb-6">
                Overview
              </h2>
              <div className="space-y-6 text-[#666] text-large font-light leading-relaxed">
                <p>
                  I currently work with <strong>AIPF.Finance</strong>, a platform designed to help individuals explore cryptocurrency education, community learning, and digital finance opportunities.
                </p>
                <p>
                  The digital asset space is complex and often overwhelming. AIPF aims to provide a structured ecosystem where members can access educational resources and community support.
                </p>
              </div>
            </FadeIn>

            {/* [PLACEHOLDER - verify before publishing] */}
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-3xl p-10 md:p-14 border border-[#ECE8E1]">
                <h2 className="font-display text-2xl font-semibold text-[#111111] mb-6">
                  Platform Details
                </h2>
                <div className="space-y-4">
                  <p className="text-sm font-medium text-red-500 uppercase tracking-widest mb-4">[Placeholder Content - Needs Verification]</p>
                  <p className="text-[#666] font-light leading-relaxed">
                    This section will contain verified facts about the AIPF ecosystem, its services, and how the platform operates. It will not contain guaranteed returns or speculative financial claims.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="font-display text-3xl font-semibold text-[#111111] mb-6">
                Interested in learning more?
              </h2>
              <p className="text-[#666] text-large font-light leading-relaxed mb-8">
                If you are interested in exploring the platform and whether it aligns with your educational goals, I am happy to guide you through it in a private consultation.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <MagneticButton
                  as="a"
                  href={AIPF_REFERRAL_LINK}
                  className="px-8 py-4 bg-[#111111] text-white text-sm font-medium rounded-full hover:bg-[#C8A03B] transition-colors duration-300 w-full sm:w-auto text-center"
                >
                  Join via Referral Link
                </MagneticButton>
                <a
                  href="/consultation"
                  className="text-sm text-[#111111] border-b border-[#111111]/20 hover:border-[#C8A03B] hover:text-[#C8A03B] transition-colors pb-1"
                >
                  Schedule a Consultation First →
                </a>
              </div>
            </FadeIn>

            {/* Disclaimer */}
            <FadeIn delay={0.3} className="pt-16 border-t border-[#ECE8E1]">
              <p className="text-xs text-[#999] leading-relaxed">
                <strong>Important Risk Warning:</strong> My involvement with AIPF.Finance is educational and community-focused. I do not guarantee profits or provide financial advice. Any decision to use the platform is at your own discretion. Please review all platform terms and consider the significant risks associated with cryptocurrency before participating.
              </p>
            </FadeIn>

          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
