import { cycleSteps } from "@/data/institutionnel";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Cycle de vie des projets : timeline horizontale (desktop) / verticale (mobile).
 * Numéros en Roboto Mono, trait de liaison discret.
 */
export function Timeline() {
  return (
    <div>
      {/* Desktop : horizontal */}
      <ol className="hidden gap-4 md:grid md:grid-cols-7">
        {cycleSteps.map((step, i) => (
          <Reveal as="li" key={step.number} delay={i * 0.06} className="relative">
            <div className="flex items-center">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-navy font-mono text-sm font-medium text-yellow">
                {step.number}
              </span>
              {i < cycleSteps.length - 1 && (
                <span aria-hidden className="mx-2 h-px flex-1 bg-line" />
              )}
            </div>
            <h3 className="font-display mt-4 text-sm font-bold leading-snug text-navy">
              {step.title}
            </h3>
          </Reveal>
        ))}
      </ol>

      {/* Mobile : vertical */}
      <ol className="space-y-0 md:hidden">
        {cycleSteps.map((step, i) => (
          <Reveal as="li" key={step.number} delay={i * 0.04} className="relative flex gap-5 pb-8 last:pb-0">
            <div className="flex flex-col items-center">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-navy font-mono text-sm font-medium text-yellow">
                {step.number}
              </span>
              {i < cycleSteps.length - 1 && (
                <span aria-hidden className="mt-2 w-px flex-1 bg-line" />
              )}
            </div>
            <h3 className="font-display pt-2.5 text-base font-bold leading-snug text-navy">
              {step.title}
            </h3>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}