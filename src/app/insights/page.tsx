import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/ui/FadeIn";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights",
  description: "Market thinking and educational articles clearly written.",
};

const ARTICLES = [
  {
    slug: "#",
    category: "Fundamentals",
    title: "Understanding Bitcoin: Why It Was Created and What Problem It Solves",
    excerpt: "A clear, honest explanation of Bitcoin — its origins, its design philosophy, and why millions of people around the world find it relevant to their financial lives. No jargon, just the core principles.",
    date: "July 2026",
    readTime: "6 min",
    featured: true,
  },
  {
    slug: "#",
    category: "Blockchain",
    title: "Blockchain Explained Without the Jargon",
    excerpt: "What is a blockchain, really? Stripping away the buzzwords to explain the technology in plain language.",
    date: "June 2026",
    readTime: "5 min",
  },
  {
    slug: "#",
    category: "Risk Management",
    title: "The First Rule of Trading: Protecting What You Have",
    excerpt: "Position sizing, stop-loss strategies, and the psychological discipline required to survive in volatile markets.",
    date: "May 2026",
    readTime: "8 min",
  },
  {
    slug: "#",
    category: "Trading Psychology",
    title: "Why Most Traders Lose: Emotions and Ego",
    excerpt: "An honest look at the behavioural patterns that lead to poor trading decisions — and how to build discipline.",
    date: "April 2026",
    readTime: "7 min",
  },
];

export default function InsightsPage() {
  const featured = ARTICLES.find(a => a.featured);
  const others = ARTICLES.filter(a => !a.featured);

  return (
    <>
      <Navbar />
      <main className="pt-24 md:pt-32 bg-[#FAF9F6] min-h-screen">
        
        {/* Header */}
        <div className="container-wide pb-16 md:pb-24 border-b border-[#ECE8E1]">
          <FadeIn>
            <p className="label mb-6">Insights</p>
            <h1 className="font-display text-display font-semibold text-[#111111] leading-tight">
              Market thinking,
              <br />
              <em className="font-normal italic text-[#666]">clearly written.</em>
            </h1>
          </FadeIn>
        </div>

        <div className="container-wide py-16 md:py-24">
          
          {/* Featured Article */}
          {featured && (
            <FadeIn>
              <Link href={featured.slug} className="group block mb-24">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
                  <div className="lg:col-span-8">
                    <div className="w-full aspect-[16/9] bg-white rounded-[32px] border border-[#ECE8E1] flex items-center justify-center relative overflow-hidden transition-colors group-hover:border-[#C8A03B]">
                      {/* Placeholder for featured image */}
                      <div className="absolute inset-0 bg-[#C8A03B]/5" />
                    </div>
                  </div>
                  <div className="lg:col-span-4 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-6">
                      <p className="label">{featured.category}</p>
                      <span className="text-xs text-[#999]">{featured.readTime} read</span>
                    </div>
                    <h2 className="font-display text-[clamp(2rem,4vw,2.5rem)] font-semibold text-[#111111] leading-tight mb-6 group-hover:text-[#C8A03B] transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-[#666] font-light leading-relaxed mb-8">
                      {featured.excerpt}
                    </p>
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-[#111111] group-hover:text-[#C8A03B] transition-colors">
                      Read article <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </Link>
            </FadeIn>
          )}

          {/* Other Articles */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {others.map((article, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Link href={article.slug} className="group block h-full flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <p className="label">{article.category}</p>
                    <span className="text-xs text-[#999]">{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#111111] leading-tight mb-4 group-hover:text-[#C8A03B] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-[#666] font-light leading-relaxed mb-6 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="inline-flex items-center text-xs font-medium uppercase tracking-widest text-[#999] group-hover:text-[#C8A03B] transition-colors">
                    Read <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
