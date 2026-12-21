import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { mission, vision, valeurs } from "@/data/institutionnel";
import { buildMetadata } from "@/lib/metadata";
import { formatPhoneHref } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "À propos",
  description:
    "ACIGI, plateforme panafricaine d'ingénierie, d'industrialisation et de structuration financière : identité, mission, vision et valeurs.",
  path: "/a-propos",
});

const facts = [
  ["Dénomination", site.legalName],
  ["Positionnement", "Groupe d'ingénierie, de développement de projets et d'investissement industriel"],
  ["Siège", site.headquarters],
  ["Zone d'intervention", site.zones.join(", ")],
  ["Président-Directeur Général", site.pdg.name],
  ["Activité principale", "Développement, structuration, financement et réalisation de projets industriels, immobiliers et d'infrastructures"],
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Une plateforme panafricaine d'ingénierie intégrée"
        description="ACIGI développe, structure et accompagne la réalisation de projets industriels, immobiliers et d'infrastructures à forte valeur ajoutée sur le continent africain."
      />

      <section className="bg-cream py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="mb-8 border-l-2 border-yellow pl-5">
              <Image
                src={withBasePath("/brand/acigi-logo-original.png")}
                alt="Logo officiel ACIGI — Alpha Complexe Ingénierie Groupe International"
                width={1296}
                height={985}
                className="h-28 w-auto md:h-32"
              />
            </div>
            <SectionHeader eyebrow="Identité" title="Le groupe en quelques repères" />
            <p className="pretty mt-5 text-sm leading-relaxed text-muted">
              Les informations ci-dessous sont issues de la présentation institutionnelle
              d'ACIGI. Elles décrivent le positionnement et le périmètre d'intervention du
              groupe.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <dl className="divide-y divide-line border-y border-line">
              {facts.map(([label, value]) => (
                <div key={label} className="grid gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-action">{label}</dt>
                  <dd className="text-sm leading-relaxed text-navy sm:col-span-2">{value}</dd>
                </div>
              ))}
              <div className="grid gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-action">Contacts</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1 sm:col-span-2">
                  {site.phones.map((p) => (
                    <a key={p} href={formatPhoneHref(p)} className="font-mono text-sm text-navy hover:text-action">
                      {p}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="reveal-img relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-navy shadow-card">
              <Image
                src={withBasePath("/images/engineer.jpg")}
                alt="Ingénieur africain sur un chantier industriel en environnement professionnel"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <SectionHeader eyebrow="Mission & vision" title="Créer de la valeur durable" />
            <h3 className="font-display mt-8 text-lg font-bold text-navy">Mission</h3>
            <p className="pretty mt-3 text-base leading-[1.8] text-muted">{mission}</p>
            <h3 className="font-display mt-8 text-lg font-bold text-navy">Vision</h3>
            <p className="pretty mt-3 text-base leading-[1.8] text-muted">{vision}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeader eyebrow="Valeurs fondamentales" title="Les principes qui guident notre action" />
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {valeurs.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.06} className="bg-paper p-7">
                <p className="font-mono text-xs text-action">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display mt-3 text-lg font-bold text-navy">{v.title}</h3>
                <p className="pretty mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site container-read">
          <Reveal>
            <SectionHeader eyebrow="Gouvernance" title="Un pilotage stratégique clairement identifié" />
            <dl className="mt-8 border-y border-line py-6">
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-action">
                {site.pdg.role}
              </dt>
              <dd className="font-display mt-2 text-xl font-bold text-navy">{site.pdg.name}</dd>
              <dd className="pretty mt-2 text-sm leading-relaxed text-muted">
                Pilotage stratégique, développement des projets, ingénierie et structuration
                financière.
              </dd>
            </dl>
            <p className="pretty mt-6 text-xs leading-relaxed text-muted">
              Les autres fonctions institutionnelles transmises sont en cours de vérification
              et seront publiées après confirmation et autorisation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="font-display max-w-xl text-2xl font-bold text-paper md:text-3xl">
            Découvrir notre offre intégrée
          </h2>
          <Button href="/expertises" variant="accent" arrow>
            Nos expertises
          </Button>
        </div>
      </section>
    </>
  );
}