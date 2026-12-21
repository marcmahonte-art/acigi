import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import { partenaires, partnerCategories } from "@/data/partenaires";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Grille de logos partenaires, pilotée par /data/partenaires.ts.
 * Aucun partenaire inventé : tant que la liste est vide, état « alliances en construction ».
 */
export function PartnerGrid() {
  if (partenaires.length > 0) {
    return (
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {partenaires.map((p) => (
          <li
            key={p.name}
            className="flex h-28 items-center justify-center rounded-md border border-line bg-paper p-6"
          >
            <Image src={withBasePath(p.logo)} alt={`Logo ${p.name}`} width={160} height={64} className="max-h-16 w-auto object-contain" />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {partnerCategories.map((cat, i) => (
          <Reveal as="li" key={cat.label} delay={i * 0.06}>
            <div className="flex h-full flex-col rounded-md border border-dashed border-line bg-paper p-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-action">
                {cat.label}
              </p>
              <p className="pretty mt-3 flex-1 text-sm leading-relaxed text-muted">{cat.description}</p>
              <p className="mt-4 border-t border-line pt-3 text-xs text-muted">
                Logos en attente de validation
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
      <p className="pretty mt-6 max-w-2xl text-sm leading-relaxed text-muted">
        ACIGI construit des alliances avec des acteurs institutionnels, financiers, industriels et
        techniques. Les partenariats confirmés seront présentés ici après validation.
      </p>
    </div>
  );
}