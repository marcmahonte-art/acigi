import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { SPVDiagram } from "@/components/sections/SPVDiagram";
import { expertises } from "@/data/expertises";
import { financementItems, spvPrinciples } from "@/data/institutionnel";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Ingénierie & financement",
  description:
    "Offre intégrée d'ACIGI : ingénierie EPC / Co-EPC, structuration financière, Project Finance, crédit d'équipement et sociétés de projet dédiées (SPV).",
  path: "/ingenierie-financement",
});

export default function IngenierieFinancementPage() {
  return (
    <>
      <PageHero
        eyebrow="Ingénierie & financement"
        title="Une offre intégrée, du concept à la mise en service"
        description="ACIGI développe une offre intégrée destinée aux maîtres d'ouvrage publics et privés, investisseurs et partenaires industriels. Selon les compétences mobilisées, les accords conclus et le périmètre contractuel, le groupe peut intervenir comme développeur, arrangeur, partenaire d'ingénierie, EPC ou Co-EPC."
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeader
              eyebrow="Ingénierie"
              title="Six expertises complémentaires"
              description="Chaque intervention est définie par le mandat confié et les accords conclus."
            />
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {expertises.map((e) => (
              <Reveal key={e.slug} className="bg-paper p-7">
                <p className="font-mono text-xs text-action">{e.number}</p>
                <h3 className="font-display mt-3 text-lg font-bold text-navy">{e.title}</h3>
                <p className="pretty mt-2 text-sm leading-relaxed text-muted">{e.short}</p>
                <Link
                  href={`/expertises#${e.slug}`}
                  className="mt-4 inline-flex items-center gap-2 font-display text-sm font-semibold text-action hover:text-action-hover"
                >
                  Détail de l'expertise <ArrowRight aria-hidden className="size-4" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              eyebrow="Financement"
              title="Mobiliser des capitaux dans un cadre structuré"
              description="Préparation et coordination de financements, sous réserve des procédures de diligence et des approbations des établissements financiers."
            />
            <p className="pretty mt-6 border-l-2 border-yellow pl-5 text-sm leading-relaxed text-muted">
              Toute mobilisation de fonds, garantie ou intervention d'un établissement
              financier demeure soumise à ses procédures de diligence, à ses approbations et
              à la signature des documents définitifs.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <ul className="divide-y divide-line border-y border-line">
              {financementItems.map((item) => (
                <li key={item} className="flex items-start gap-3 py-4 text-sm leading-relaxed text-navy">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-action" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              eyebrow="Structuration juridique"
              title="La société de projet dédiée (SPV)"
              description="ACIGI privilégie, lorsque cela est pertinent, une entité dédiée par opération afin de distinguer les activités, engagements, financements et flux propres à chaque projet."
            />
            <ul className="mt-8 space-y-3">
              {spvPrinciples.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-yellow" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="lg:col-span-6">
            <SPVDiagram />
          </div>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display max-w-xl text-2xl font-bold text-paper md:text-3xl">
            Structurer ensemble votre prochain projet
          </h2>
          <Button href="/contact" variant="accent" arrow>
            Entrer en contact
          </Button>
        </div>
      </section>
    </>
  );
}