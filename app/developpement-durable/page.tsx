import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { DataIcon } from "@/components/ui/DataIcon";
import { esgAxes } from "@/data/institutionnel";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Développement durable (ESG)",
  description:
    "Approche ESG d'ACIGI : maîtrise des impacts environnementaux, emploi et compétences locales, transparence, conformité et gestion des risques.",
  path: "/developpement-durable",
});

export default function DeveloppementDurablePage() {
  return (
    <>
      <PageHero
        eyebrow="Développement durable · ESG"
        title="Construire avec responsabilité"
        description="Environnement, social et gouvernance : trois axes qui structurent l'approche d'ACIGI pour des projets durables et utiles aux territoires."
      />

      {esgAxes.map((axis, i) => (
        <section
          key={axis.slug}
          className={`py-20 md:py-28 ${i % 2 === 0 ? "bg-paper" : "bg-cream"}`}
        >
          <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className={i % 2 === 0 ? "lg:col-span-6" : "lg:order-2 lg:col-span-6"}>
              <div className="flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-sm bg-navy font-display text-2xl font-extrabold text-yellow">
                  {axis.letter}
                </span>
                <h2 className="font-display flex items-center gap-3 text-3xl font-bold tracking-tight text-navy md:text-4xl">
                  <DataIcon name={axis.icon} className="size-7 text-action" />
                  {axis.title}
                </h2>
              </div>
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {axis.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 py-4 text-sm leading-relaxed text-navy">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-yellow" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className={i % 2 === 0 ? "lg:col-span-6" : "lg:order-1 lg:col-span-6"}>
              <div className="reveal-img relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-navy shadow-card">
                <Image
                  src={withBasePath(axis.image)}
                  alt={axis.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-navy py-20 md:py-28">
        <div className="container-site container-read">
          <Reveal>
            <SectionHeader
              tone="dark"
              eyebrow="Notre engagement"
              title="Une responsabilité proportionnée à chaque projet"
              description="Les dispositions environnementales, sociales et de gouvernance sont définies en fonction des exigences applicables, des caractéristiques de chaque opération et des engagements contractés avec les partenaires."
            />
            <p className="pretty mt-6 max-w-2xl text-sm leading-relaxed text-gray">
              ACIGI ne présente aucune certification ou performance ESG non vérifiée. Les
              informations détaillées seront publiées lorsqu'elles auront été documentées et
              validées.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="accent" arrow>
                Échanger sur notre approche
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}