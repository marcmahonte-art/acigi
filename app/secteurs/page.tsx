import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { secteurs } from "@/data/secteurs";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Nos secteurs d'intervention",
  description:
    "Industrie, immobilier & BTP, énergie & pétrole, mines, agro-industrie, télécommunications & digital, formation & capital humain : les sept pôles ACIGI.",
  path: "/secteurs",
});

export default function SecteursPage() {
  return (
    <>
      <PageHero
        eyebrow="Secteurs d'intervention"
        title="Des secteurs stratégiques pour transformer l'Afrique"
        description="Le groupe organise son développement autour de pôles sectoriels complémentaires. Les projets sont étudiés individuellement et peuvent être portés par des sociétés de projet dédiées."
      />

      {secteurs.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={`scroll-mt-24 py-20 md:py-28 ${i % 2 === 0 ? "bg-paper" : "bg-cream"}`}
        >
          <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className={i % 2 === 0 ? "lg:col-span-6" : "lg:order-2 lg:col-span-6"}>
              <p className="font-mono text-sm text-action">{s.number}</p>
              <h2 className="font-display balance mt-3 text-3xl font-bold tracking-tight text-navy md:text-4xl">
                {s.title}
              </h2>
              <p className="pretty mt-5 text-base leading-relaxed text-muted">{s.short}</p>
              <ul className="mt-7 divide-y divide-line border-y border-line">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-navy">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-yellow" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className={i % 2 === 0 ? "lg:col-span-6" : "lg:order-1 lg:col-span-6"}>
              <div className="reveal-img relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-navy shadow-card">
                <Image
                  src={withBasePath(s.image)}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-navy py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display max-w-xl text-2xl font-bold text-paper md:text-3xl">
            Un projet dans l'un de ces secteurs ?
          </h2>
          <Button href="/contact" variant="accent" arrow>
            Échanger avec ACIGI
          </Button>
        </div>
      </section>
    </>
  );
}