import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Mentions légales",
  description: "Informations légales relatives au site institutionnel ACIGI.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero eyebrow="Informations légales" title="Mentions légales" />
      <section className="bg-paper py-20 md:py-28">
        <div className="container-site container-read">
          <Reveal>
            <div className="prose-machine space-y-10">
              <Block title="Éditeur du site">
                <p>{site.legalName} (ACIGI), {site.headquarters}.</p>
              </Block>
              <Block title="Directeur de la publication">
                <p>{site.pdg.name}, {site.pdg.role}.</p>
              </Block>
              <Block title="Contact">
                <p>{site.headquarters}</p>
                <p>{site.phones.join(" · ")}</p>
              </Block>
              <Block title="Hébergement">
                <p>Informations relatives à l'hébergeur à compléter par ACIGI avant publication définitive.</p>
              </Block>
              <Block title="Propriété intellectuelle">
                <p>
                  L'ensemble des contenus du site (textes, marques, identité visuelle et
                  photographies) est protégé. Toute reproduction, même partielle, est soumise
                  à autorisation préalable. Les photographies présentées sont des visuels
                  illustratifs remplaçables par des images fournies par ACIGI.
                </p>
              </Block>
              <Block title="Fiabilité des informations">
                <p>
                  Les projets et initiatives sont présentés comme des initiatives en
                  structuration. Aucun montant, partenaire confirmé, chiffre de performance ou
                  résultat non vérifié n'est publié. Les informations marquées « à valider »
                  doivent être confirmées par ACIGI avant communication engageant le groupe.
                </p>
              </Block>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-line pb-8 last:border-0">
      <h2 className="font-display text-xl font-bold text-navy">{title}</h2>
      <div className="pretty mt-3 space-y-2 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  );
}