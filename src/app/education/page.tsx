import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Education",
  description: "Educational resources on cryptocurrency basics, blockchain, and risk management.",
};

const TOPICS = [
  {
    num: "01",
    title: "Cryptocurrency Basics",
    desc: "What is cryptocurrency? How does it differ from traditional money? An honest, jargon-free introduction to digital currencies and why they exist.",
  },
  {
    num: "02",
    title: "Blockchain Fundamentals",
    desc: "Understanding the technology behind digital assets. How blockchain works, why it matters, and what it actually does — without the hype.",
  },
  {
    num: "03",
    title: "Trading Psychology",
    desc: "The most underrated skill in any market. Fear, greed, overconfidence, and how to build the mental frameworks necessary to trade with discipline.",
  },
  {
    num: "04",
    title: "Risk Management",
    desc: "Position sizing, stop losses, portfolio allocation, and the mathematical reality of protecting capital. Risk management is not optional — it is the strategy.",
  },
  {
    num: "05",
    title: "Digital Finance",
    desc: "How traditional finance is evolving alongside blockchain infrastructure. Understanding DeFi, digital payments, and what the next decade may look like.",
  },
  {
    num: "06",
    title: "Long-Term Learning",
    desc: "The markets will always be changing. Building a habit of continuous study, critical thinking, and intellectual humility is the most valuable investment you can make.",
  },
];

export default function EducationPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 md:pt-32 bg-[#FAF9F6] min-h-screen">
        
        {/* Header */}
        <div className="container-wide pb-16 md:pb-24 border-b border-[#ECE8E1]">
          <FadeIn>
            <p className="label mb-6">Education</p>
            <h1 className="font-display text-display font-semibold text-[#111111] leading-tight mb-8">
              Understanding before
              <br />
              <em className="font-normal italic text-[#666]">investing.</em>
            </h1>
            <p className="text-[#666] text-large font-light leading-relaxed max-w-2xl">
              The following topics form the foundation of what I discuss in consultations and community sessions. None of this constitutes financial advice — it is education, designed to help you ask better questions.
            </p>
          </FadeIn>
        </div>

        {/* Topics Grid */}
        <div className="container-wide py-16 md:py-32">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {TOPICS.map((topic, i) => (
              <FadeIn key={topic.num} delay={i * 0.1}>
                <div className="bg-white rounded-3xl p-10 md:p-12 border border-[#ECE8E1] h-full flex flex-col hover:border-[#C8A03B] transition-colors duration-500">
                  <span className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold text-black/[0.04] leading-none mb-6">
                    {topic.num}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#111111] mb-4">
                    {topic.title}
                  </h3>
                  <div className="w-12 h-px bg-[#C8A03B] mb-6" />
                  <p className="text-[#666] text-base font-light leading-relaxed">
                    {topic.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Disclaimer Box */}
          <FadeIn delay={0.4} className="mt-20">
            <div className="bg-white border border-[#ECE8E1] p-10 rounded-[32px]">
              <p className="label mb-4">Educational Disclaimer</p>
              <p className="text-[#666] text-sm leading-relaxed font-light">
                All content provided is for educational and informational purposes only. It does not constitute financial advice, investment recommendations, or an invitation to participate in any financial activity. Cryptocurrency markets are highly volatile and involve significant risk of loss. Always conduct your own research and consult with a qualified financial professional before making investment decisions.
              </p>
            </div>
          </FadeIn>
        </div>

      </main>
      <Footer />
    </>
  );
}
