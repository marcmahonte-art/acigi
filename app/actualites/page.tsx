import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { actualites, perspectives, formatDate } from "@/data/actualites";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Actualités & publications",
  description:
    "Perspectives et publications d'ACIGI sur l'industrialisation de l'Afrique, la structuration financière et le capital humain.",
  path: "/actualites",
});

export default function ActualitesPage() {
  return (
    <>
      <PageHero
        eyebrow="Actualités & publications"
        title="Actualités & perspectives"
        description="Espace éditorial du groupe : analyses et éclairages sur les projets industriels, les infrastructures et le développement en Afrique."
      />

      <section className="bg-cream py-16 md:py-20">
        <div className="container-site container-read">
          <Reveal>
            <SectionHeader
              eyebrow="Actualités"
              title="Communications du groupe"
              description="Les actualités vérifiées seront publiées ici dès leur validation par ACIGI."
            />
            <div className="mt-8 rounded-md border border-dashed border-line bg-paper p-8 md:p-10">
              <p className="font-display text-lg font-bold text-navy">Aucune actualité publiée à ce jour</p>
              <p className="pretty mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {actualites.length === 0
                  ? "Aucun événement, accord ou réalisation n'est présenté tant qu'il n'a pas été documenté et validé. Cette rubrique est prête à accueillir les communications officielles."
                  : ""}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeader
              eyebrow="Perspectives"
              title="Éclairages sur l'industrialisation"
              description="Analyses éditoriales fondées sur le positionnement institutionnel d'ACIGI. Elles ne constituent pas des annonces d'événements ou de partenariats."
            />
          </Reveal>
          <div className="mt-12 space-y-16">
            {perspectives
              .filter((a) => a.published)
              .map((article, i) => (
                <article
                  key={article.slug}
                  id={article.slug}
                  className={`grid scroll-mt-28 gap-10 lg:grid-cols-12 lg:gap-16 ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <Reveal className={i % 2 === 1 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
                    <div className="reveal-img relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-navy shadow-card">
                      <Image
                        src={withBasePath(article.image)}
                        alt={article.alt}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </Reveal>
                  <Reveal delay={0.1} className={i % 2 === 1 ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}>
                    <p className="flex items-center gap-3">
                      <Badge tone="green">{article.category}</Badge>
                      <time dateTime={article.date} className="font-mono text-xs text-muted">
                        {formatDate(article.date)}
                      </time>
                    </p>
                    <h2 className="font-display balance mt-4 text-2xl font-bold leading-snug text-navy md:text-3xl">
                      {article.title}
                    </h2>
                    <p className="pretty mt-4 text-base leading-relaxed text-muted">
                      {article.excerpt}
                    </p>
                    <div className="mt-5 space-y-4">
                      {article.body.map((para) => (
                        <p key={para.slice(0, 40)} className="pretty text-sm leading-[1.8] text-muted">
                          {para}
                        </p>
                      ))}
                    </div>
                  </Reveal>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display max-w-xl text-2xl font-bold text-paper md:text-3xl">
            Une information à nous transmettre ?
          </h2>
          <Button href="/contact" variant="accent" arrow>
            Nous contacter
          </Button>
        </div>
      </section>
    </>
  );
}