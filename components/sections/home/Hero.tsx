"use client";

import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

/** Hero d'accueil — photographie industrielle forte, overlay navy progressif. */
export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 20 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.15 : 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy">
      <Image
        src={withBasePath("/images/hero.jpg")}
        alt="Cimenterie moderne en Afrique de l'Ouest au crépuscule : tour de préchauffage, silos et convoyeurs"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-navy/95 via-navy/75 to-navy/25"
      />
      <div aria-hidden className="absolute inset-0 bg-navy/25" />

      <div className="container-site relative z-10 flex flex-col justify-center pb-28 pt-36 md:pb-32">
        <motion.div {...rise(0.1)} className="max-w-4xl">
          <p className="eyebrow flex items-center gap-3 tracking-[0.12em] text-yellow sm:tracking-[0.22em]">
            <span aria-hidden className="inline-block h-px w-10 bg-yellow" />
            ACIGI — {site.legalName}
          </p>
        </motion.div>

        <motion.h1
          {...rise(0.18)}
          className="font-display balance mt-6 max-w-4xl text-[clamp(1.75rem,7vw,5.5rem)] font-extrabold uppercase leading-[1.06] tracking-[-0.025em] text-paper"
        >
          Construire
          <br />
          l'industrialisation
          <br />
          de l'Afrique
        </motion.h1>

        <motion.p
          {...rise(0.28)}
          className="pretty mt-7 max-w-xl text-base leading-relaxed text-paper/85 md:text-lg"
        >
          Nous développons, structurons et accompagnons la réalisation de projets
          industriels, immobiliers et d'infrastructures à forte valeur ajoutée sur le
          continent africain.
        </motion.p>

        <motion.div {...rise(0.36)} className="mt-9 flex flex-wrap gap-4">
          <Button href="/expertises" variant="accent" size="lg" arrow>
            Découvrir nos expertises
          </Button>
          <Button href="/projets" variant="outline-light" size="lg" arrow>
            Explorer nos projets
          </Button>
        </motion.div>
      </div>

      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-paper/60">
          Défiler
        </span>
        <span className="h-12 w-px bg-paper/40" />
      </div>
    </section>
  );
}