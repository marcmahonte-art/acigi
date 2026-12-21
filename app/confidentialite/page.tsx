import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Politique de confidentialité",
  description: "Traitement des données personnelles sur le site institutionnel ACIGI.",
  path: "/confidentialite",
});

export default function ConfidentialitePage() {
  return (
    <>
      <PageHero eyebrow="Données personnelles" title="Politique de confidentialité" />
      <section className="bg-paper py-20 md:py-28">
        <div className="container-site container-read">
          <Reveal>
            <div className="space-y-10">
              <Block title="Responsable du traitement">
                <p>{site.legalName} (ACIGI), {site.headquarters}.</p>
              </Block>
              <Block title="Données collectées">
                <p>
                  Le formulaire de contact recueille uniquement les informations que vous
                  saisissez : nom, organisation, adresse email, téléphone, sujet et message.
                  Les champs obligatoires sont signalés.
                </p>
              </Block>
              <Block title="Finalité et mode de traitement">
                <p>
                  Le formulaire ne transmet aucune donnée à un serveur. Il prépare un message
                  dans votre messagerie électronique (mailto) que vous envoyez volontairement.
                  Les données sont alors traitées dans le cadre de la réponse apportée à votre
                  demande.
                </p>
              </Block>
              <Block title="Cookies et mesures d'audience">
                <p>
                  Le site ne dépose pas de cookies publicitaires. Aucun outil de mesure
                  d'audience tiers n'est intégré à cette version.
                </p>
              </Block>
              <Block title="Durée de conservation et droits">
                <p>
                  Les messages reçus sont conservés le temps nécessaire au traitement de la
                  demande. Vous pouvez demander l'accès, la rectification ou la suppression
                  de vos données en écrivant à ACIGI via le formulaire de contact ou les
                  coordonnées téléphoniques publiées.
                </p>
              </Block>
              <Block title="Coordonnées à confirmer">
                <p>
                  L'adresse email utilisée par le formulaire provient d'un support
                  d'identification d'ACIGI et est en cours de validation. Toute modification
                  sera reflétée sur cette page et dans les données du site.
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