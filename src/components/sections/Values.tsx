import { FadeIn } from "@/components/ui/FadeIn";

const VALUES = [
  {
    label: "Knowledge",
    text: "Before any investment, before any decision — understanding must come first. Every conversation I have begins with education.",
  },
  {
    label: "Discipline",
    text: "Twenty-six years in network marketing taught me that results are not built overnight. Long-term thinking is the only sustainable approach.",
  },
  {
    label: "Consistency",
    text: "Markets fluctuate. Relationships endure. The principles I apply to trading are the same ones that built my communities over decades.",
  },
];

export function Values() {
  return (
    <section className="bg-white border-t border-black/5 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="mb-16">
          <p className="text-xs font-medium text-accent uppercase tracking-[0.25em] mb-4">
            Philosophy
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-foreground">
            Three principles.
            <br />
            <em className="font-normal text-foreground/40">Always.</em>
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
          {VALUES.map((v, i) => (
            <FadeIn key={v.label} delay={i * 0.1}>
              <div className="flex flex-col">
                <span className="text-xs font-medium text-accent uppercase tracking-widest mb-4">
                  0{i + 1}
                </span>
                <h3 className="font-playfair text-2xl font-semibold text-foreground mb-4">
                  {v.label}
                </h3>
                <div className="w-8 h-px bg-black/10 mb-6" />
                <p className="text-sm text-secondary leading-relaxed">{v.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
