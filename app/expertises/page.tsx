import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { DataIcon } from "@/components/ui/DataIcon";
import { Button } from "@/components/ui/Button";
import { expertises } from "@/data/expertises";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Nos expertises",
  description:
    "Développement de projets, ingénierie EPC / Co-EPC, structuration financière, crédit d'équipement, participation au capital et accompagnement opérationnel.",
  path: "/expertises",
});

export default function ExpertisesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos expertises"
        title="De l'idée à la réalisation"
        description="Une offre intégrée destinée aux maîtres d'ouvrage publics et privés, investisseurs et partenaires industriels. Selon les compétences mobilisées, les accords conclus et le périmètre contractuel, ACIGI peut intervenir comme développeur, arrangeur, partenaire d'ingénierie, EPC ou Co-EPC."
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="eyebrow text-action">06 expertises</p>
                <p className="pretty mt-4 text-sm leading-relaxed text-muted">
                  Chaque mission est étudiée selon le projet, le mandat confié et les
                  partenaires mobilisés. Aucune intervention n'est présumée acquise.
                </p>
                <div className="reveal-img relative mt-8 hidden aspect-[4/5] overflow-hidden rounded-md border border-line bg-navy shadow-card lg:block">
                  <Image
                    src={withBasePath("/images/engineer.jpg")}
                    alt="Ingénieur africain en environnement industriel professionnel"
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-line border-t border-line">
              {expertises.map((e) => (
                <li key={e.slug} id={e.slug} className="scroll-mt-28 py-10 first:pt-0 md:py-14">
                  <Reveal>
                    <div className="flex items-start gap-5 md:gap-8">
                      <span className="font-mono text-sm text-action">{e.number}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="flex size-11 items-center justify-center rounded-sm bg-navy text-yellow">
                            <DataIcon name={e.icon} className="size-5" />
                          </span>
                          <h2 className="font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">
                            {e.title}
                          </h2>
                        </div>
                        <p className="pretty mt-5 text-base leading-[1.8] text-muted md:text-base">
                          {e.detail}
                        </p>
                        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                          {e.points.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-yellow" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display max-w-xl text-2xl font-bold text-paper md:text-3xl">
            Parlons de votre projet structurant
          </h2>
          <Button href="/contact" variant="accent" arrow>
            Nous contacter
          </Button>
        </div>
      </section>
    </>
  );
}