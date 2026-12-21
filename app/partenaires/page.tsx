import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { PartnerGrid } from "@/components/sections/PartnerGrid";
import { partnerCategories } from "@/data/partenaires";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Partenaires",
  description:
    "Alliances stratégiques d'ACIGI : institutions publiques, financeurs, groupes industriels et partenaires techniques.",
  path: "/partenaires",
});

export default function PartenairesPage() {
  return (
    <>
      <PageHero
        eyebrow="Partenaires"
        title="Construire des alliances stratégiques"
        description="La qualité des alliances conditionne la réussite des projets structurants. ACIGI travaille avec des acteurs publics, financiers, industriels et techniques, dans le cadre de partenariats adaptés à chaque projet."
      />

      <section className="bg-cream py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeader
              eyebrow="Écosystème"
              title="Des compétences complémentaires autour de chaque projet"
              description="Les logos des partenaires confirmés seront présentés ici après validation."
            />
          </Reveal>
          <div className="mt-10">
            <PartnerGrid />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeader
              eyebrow="Catégories de partenaires"
              title="Quatre familles d'alliances"
            />
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
            {partnerCategories.map((cat, i) => (
              <Reveal key={cat.label} delay={(i % 2) * 0.06} className="bg-paper p-8">
                <p className="font-mono text-xs text-action">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display mt-3 text-xl font-bold text-navy">{cat.label}</h3>
                <p className="pretty mt-3 text-sm leading-relaxed text-muted">{cat.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display max-w-xl text-2xl font-bold text-paper md:text-3xl">
            Proposer une collaboration
          </h2>
          <Button href="/contact" variant="accent" arrow>
            Entrer en contact
          </Button>
        </div>
      </section>
    </>
  );
}