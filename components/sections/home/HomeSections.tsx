import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ExpertiseCard } from "@/components/sections/ExpertiseCard";
import { SectorCard } from "@/components/sections/SectorCard";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { NewsCard } from "@/components/sections/NewsCard";
import { Timeline } from "@/components/sections/Timeline";
import { SPVDiagram } from "@/components/sections/SPVDiagram";
import { ESGCard } from "@/components/sections/ESGCard";
import { PartnerGrid } from "@/components/sections/PartnerGrid";
import { expertises } from "@/data/expertises";
import { secteurs } from "@/data/secteurs";
import { projets } from "@/data/projets";
import { perspectives } from "@/data/actualites";
import { esgAxes, ambition, spvPrinciples } from "@/data/institutionnel";

/** 03 — Présentation du groupe, composition éditoriale deux colonnes. */
export function GroupPresentation() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <div className="mb-8 border-l-2 border-yellow pl-5">
            <Image
              src={withBasePath("/brand/acigi-logo-original.png")}
              alt="Logo officiel ACIGI — Alpha Complexe Ingénierie Groupe International"
              width={1296}
              height={985}
              className="h-24 w-auto md:h-28"
            />
          </div>
          <p className="eyebrow flex items-center gap-3 text-action">
            <span aria-hidden className="inline-block h-px w-8 bg-action" />
            Le groupe
          </p>
          <h2 className="font-display balance mt-5 text-3xl font-bold leading-tight tracking-tight text-navy md:text-4xl lg:text-5xl">
            Une ingénierie intégrée au service du développement africain
          </h2>
          <div className="pretty mt-6 space-y-4 text-base leading-[1.8] text-muted md:text-base">
            <p>
              ACIGI est une plateforme panafricaine dédiée au développement de projets
              industriels, immobiliers et d'infrastructures à forte valeur ajoutée. Le groupe
              intervient à différentes étapes du cycle de vie des projets : identification des
              opportunités, études et ingénierie, structuration juridique et financière,
              mobilisation de partenaires et de capitaux, réalisation et mise en service et,
              selon les opérations, participation à l'exploitation.
            </p>
            <p>
              ACIGI associe ingénierie, structuration financière, partenariats industriels et
              mobilisation de financements. Son approche vise à faire émerger des projets
              techniquement cohérents, financièrement structurés et adaptés aux besoins des
              marchés africains, tout en favorisant la transformation locale des ressources et
              la création de valeur.
            </p>
          </div>
          <div className="mt-8">
            <Button href="/a-propos" variant="outline-dark" arrow>
              Découvrir ACIGI
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="reveal-img relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-navy shadow-card md:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={withBasePath("/images/engineer.jpg")}
              alt="Ingénieur africain en casque et gilet de sécurité sur un chantier industriel"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Ingénierie · Industrialisation · Structuration financière
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** 04 — Expertises. */
export function ExpertisesSection() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow="Nos expertises"
            title="De l'idée à la réalisation"
            description="Une offre intégrée pour les maîtres d'ouvrage publics et privés, investisseurs et partenaires industriels."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {expertises.map((e, i) => (
            <Reveal key={e.slug} delay={(i % 3) * 0.07}>
              <ExpertiseCard expertise={e} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 05 — Secteurs d'intervention, grille éditoriale dynamique sur fond navy. */
export function SecteursSection() {
  const layout = [
    "lg:col-span-6",
    "lg:col-span-6",
    "lg:col-span-4",
    "lg:col-span-4",
    "lg:col-span-4",
    "lg:col-span-6",
    "lg:col-span-6",
  ];
  return (
    <section className="bg-navy py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow="Secteurs d'intervention"
            title="Des secteurs stratégiques pour transformer l'Afrique"
            description="Sept pôles complémentaires, étudiés projet par projet et portés le cas échéant par des sociétés de projet dédiées."
            tone="dark"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {secteurs.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.06} className={layout[i]}>
              <SectorCard secteur={s} wide={layout[i].includes("col-span-6")} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 06 — Cycle de vie des projets. */
export function CycleSection() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow="Approche intégrée"
            title="De l'opportunité à l'exploitation"
            description="Une continuité qui favorise la cohérence entre les choix techniques, le calendrier, le budget, le financement et les débouchés commerciaux."
          />
        </Reveal>
        <div className="mt-14">
          <Timeline />
        </div>
      </div>
    </section>
  );
}

/** 07 — Structuration des projets (SPV). */
export function SPVSection() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-site grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <SectionHeader
            eyebrow="Structuration"
            title="Des structures adaptées à chaque investissement"
            description="ACIGI privilégie, lorsque cela est pertinent, la création d'une société de projet dédiée (SPV — Special Purpose Vehicle) pour chaque opération."
          />
          <ul className="mt-8 space-y-3">
            {spvPrinciples.slice(0, 4).map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-yellow" />
                {p}
              </li>
            ))}
          </ul>
          <p className="pretty mt-6 text-sm leading-relaxed text-muted">
            La création d'une SPV, son actionnariat, ses garanties et ses mécanismes de
            contrôle sont définis au cas par cas avec les conseils juridiques, investisseurs
            et établissements financiers concernés.
          </p>
          <div className="mt-7">
            <Button href="/ingenierie-financement" variant="outline-dark" arrow>
              Ingénierie & financement
            </Button>
          </div>
        </Reveal>
        <div className="lg:col-span-6">
          <SPVDiagram />
        </div>
      </div>
    </section>
  );
}

/** 08 — Projets et initiatives (statuts vérifiés uniquement). */
export function ProjetsSection() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow="Projets & initiatives"
            title="Des initiatives au service de la transformation industrielle"
            description="Initiatives communiquées par ACIGI. Leur statut, leur périmètre et leur avancement sont présentés avec prudence, avant validation documentaire."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projets.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.07}>
              <ProjectCard projet={p} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="pretty mt-8 max-w-3xl text-xs leading-relaxed text-muted">
            Les informations relatives aux participations, accords et financements doivent
            être validées avant toute publication engageant le groupe. Aucun montant, date de
            réalisation ou partenaire confirmé n'est présenté à ce stade.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** 09 — ESG. */
export function ESGSection() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow="Développement durable"
            title="Construire avec responsabilité"
            description="Environnement, social et gouvernance : trois axes qui structurent l'approche d'ACIGI pour des projets durables et utiles aux territoires."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {esgAxes.map((axis, i) => (
            <Reveal key={axis.slug} delay={i * 0.08}>
              <ESGCard axis={axis} />
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/developpement-durable" variant="link" arrow>
            Découvrir notre approche ESG
          </Button>
        </div>
      </div>
    </section>
  );
}

/** 10 — Vision et ambition, section immersive. */
export function VisionSection() {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-28 md:py-40">
      <Image
        src={withBasePath("/images/vision.jpg")}
        alt="Zone industrielle et logistique africaine vue d'en haut au crépuscule"
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div aria-hidden className="absolute inset-0 bg-navy/75" />
      <div className="container-site container-read relative z-10">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-yellow">
            <span aria-hidden className="inline-block h-px w-8 bg-yellow" />
            Vision & ambition
          </p>
          <h2 className="font-display balance mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-paper md:text-4xl lg:text-5xl">
            Accélérer l'industrialisation durable de l'Afrique
          </h2>
          <p className="pretty mt-6 max-w-2xl text-base leading-relaxed text-gray md:text-lg">
            {ambition}
          </p>
          <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-paper/15 pt-6 font-mono text-xs uppercase tracking-[0.18em] text-paper/70">
            <span>Capacités industrielles</span>
            <span>Chaînes de valeur locales</span>
            <span>Partenariats durables</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** 11 — Partenaires. */
export function PartenairesSection() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow="Partenaires"
            title="Construire des alliances stratégiques"
            description="Institutions publiques, financeurs, groupes industriels et partenaires techniques : la qualité des alliances conditionne la réussite des projets structurants."
          />
        </Reveal>
        <div className="mt-12">
          <PartnerGrid />
        </div>
        <div className="mt-8">
          <Button href="/partenaires" variant="link" arrow>
            Devenir partenaire
          </Button>
        </div>
      </div>
    </section>
  );
}

/** 12 — Actualités & perspectives. */
export function ActualitesSection() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow="Actualités & perspectives"
            title="Actualités & perspectives"
            description="Analyses et éclairages sur l'industrialisation, la structuration financière et le capital humain en Afrique."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {perspectives.slice(0, 3).map((article, i) => (
            <Reveal key={article.slug} delay={i * 0.08}>
              <NewsCard article={article} />
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 font-display text-sm font-semibold text-action hover:text-action-hover"
          >
            Toutes les publications
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** 13 — Contact / CTA. */
export function ContactCTA() {
  return (
    <section className="bg-navy py-24 md:py-32">
      <div className="container-site container-read flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-yellow">
            <span aria-hidden className="inline-block h-px w-8 bg-yellow" />
            Nous contacter
          </p>
          <h2 className="font-display balance mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-paper md:text-4xl lg:text-5xl">
            Vous avez un projet structurant en Afrique ?
          </h2>
          <p className="pretty mt-5 max-w-xl text-base leading-relaxed text-gray">
            Échangeons sur vos ambitions industrielles, vos projets d'infrastructures et vos
            opportunités d'investissement.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="shrink-0">
          <Button href="/contact" variant="accent" size="lg" arrow>
            Entrer en contact avec ACIGI
          </Button>
        </Reveal>
      </div>
    </section>
  );
}