import { FadeIn } from "@/components/ui/FadeIn";

const STATEMENTS = [
  { num: "01", text: "Knowledge before investment." },
  { num: "02", text: "Discipline before profit." },
  { num: "03", text: "Consistency before success." },
];

export function Manifesto() {
  return (
    <section className="bg-white section-py border-t border-[#ECE8E1]">
      <div className="container-wide max-w-4xl text-center">
        <FadeIn y={16}>
          <p className="label mb-14 md:mb-20">Principles</p>
        </FadeIn>

        <div className="space-y-10 md:space-y-14">
          {STATEMENTS.map((s, i) => (
            <FadeIn key={s.num} delay={i * 0.12} y={24}>
              <div className="flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-3 sm:gap-6">
                <span className="font-body text-xs text-[#C8A03B] tracking-widest uppercase shrink-0">
                  {s.num}
                </span>
                <p className="font-display text-headline font-semibold text-[#111111] leading-tight">
                  {s.text.split(/ (?=\S+\.?$)/).map((word, wi) =>
                    word.endsWith(".") ? (
                      <em key={wi} className="font-normal italic text-[#666]">
                        {" "}{word}
                      </em>
                    ) : (
                      <span key={wi}>{word} </span>
                    )
                  )}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
