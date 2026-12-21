import { Reveal } from "@/components/ui/Reveal";

/** Bandeau d'ouverture des pages intérieures (fond navy, header transparent dessus). */
export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-navy pb-16 pt-36 md:pb-20 md:pt-44">
      <div className="container-site container-read">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-yellow">
            <span aria-hidden className="inline-block h-px w-8 bg-yellow" />
            {eyebrow}
          </p>
          <h1 className="font-display balance mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-paper md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="pretty mt-6 max-w-2xl text-base leading-relaxed text-gray md:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}