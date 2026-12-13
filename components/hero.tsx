import { HeroSlider } from "@/components/hero-slider";
import type { ProofFact } from "@/drizzle/schema";

export function Hero({
  title,
  subtitle,
  facts,
}: {
  title: string;
  subtitle: string;
  facts: ProofFact[];
}) {
  return (
    <section className="relative py-7 min-[800px]:min-h-[560px] min-[800px]:py-16">
      <div className="relative -mx-5 h-80 w-[calc(100%+40px)] min-[800px]:absolute min-[800px]:inset-y-0 min-[800px]:right-[calc((100%-100vw)/2)] min-[800px]:mx-0 min-[800px]:h-auto min-[800px]:w-[64vw]">
        <HeroSlider />
      </div>
      <div className="relative z-10 max-w-[40rem] pt-6 min-[800px]:w-[46%] min-[800px]:pt-0">
        {title ? <h1 className="mb-4 text-[40px] leading-none font-bold min-[800px]:text-[64px]">{title}</h1> : null}
        {subtitle ? <p className="mb-5 text-soft">{subtitle}</p> : null}
        <a className="btn-link" href="/exams">
          Know about the exams
        </a>
        {facts.length > 0 ? (
          <div className="mt-8 grid gap-4 border-t border-line pt-5 min-[800px]:grid-cols-3">
            {facts.map((fact) => (
              <p key={`${fact.value}-${fact.label}`}>
                <strong className="block text-[22px] font-semibold">{fact.value}</strong>
                <span className="text-soft">{fact.label}</span>
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
