import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projets } from "@/data/projets";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Nos projets",
  description:
    "Initiatives et projets présentés par ACIGI : cimenterie, complexe industriel intégré, infrastructures routières et logistiques, programmes immobiliers et partenariats académiques.",
  path: "/projets",
});

export default function ProjetsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projets & initiatives"
        title="Des initiatives au service de la transformation industrielle"
        description="Les initiatives ci-dessous sont reprises des informations communiquées par ACIGI. Leur statut, leur périmètre et leur avancement sont publiés avec prudence, avant validation documentaire."
      />

      <section className="bg-cream py-16 md:py-20">
        <div className="container-site container-read">
          <Reveal>
            <p className="pretty border-l-2 border-yellow pl-5 text-sm leading-relaxed text-muted">
              Aucun projet n'est présenté comme achevé. Aucun montant d'investissement, aucune
              date de réalisation, aucun partenaire confirmé ni chiffre de performance n'est
              avancé à ce stade. Les participations, accords et financements annoncés doivent
              être validés avant toute communication engageant le groupe.
            </p>
          </Reveal>
        </div>
      </section>

      {projets.map((p, i) => (
        <section
          key={p.slug}
          id={p.slug}
          className={`scroll-mt-24 py-16 md:py-24 ${i % 2 === 0 ? "bg-paper" : "bg-cream"}`}
        >
          <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className={i % 2 === 0 ? "lg:col-span-6" : "lg:order-2 lg:col-span-6"}>
              <div className="flex flex-wrap gap-2">
                <Badge tone="blue">{p.secteur}</Badge>
                <Badge tone="neutral">{p.status}</Badge>
              </div>
              <h2 className="font-display balance mt-5 text-2xl font-bold tracking-tight text-navy md:text-3xl">
                {p.name}
              </h2>
              <p className="pretty mt-5 text-base leading-relaxed text-muted">{p.presentation}</p>
              {p.note && (
                <p className="pretty mt-5 border-l-2 border-yellow pl-4 text-xs leading-relaxed text-muted">
                  {p.note}
                </p>
              )}
            </Reveal>
            <Reveal delay={0.1} className={i % 2 === 0 ? "lg:col-span-6" : "lg:order-1 lg:col-span-6"}>
              <div className="reveal-img relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-navy shadow-card">
                <Image
                  src={withBasePath(p.image)}
                  alt={p.alt}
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
            Présenter un projet à ACIGI
          </h2>
          <Button href="/contact" variant="accent" arrow>
            Nous contacter
          </Button>
        </div>
      </section>
    </>
  );
}