import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import type { Projet } from "@/data/projets";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function ProjectCard({ projet }: { projet: Projet }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-paper transition-shadow duration-300 hover:shadow-lift">
      <div className="reveal-img relative aspect-[16/10] overflow-hidden">
        <Image
          src={withBasePath(projet.image)}
          alt={projet.alt}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">{projet.secteur}</Badge>
          <Badge tone="neutral">{projet.status}</Badge>
        </div>
        <h3 className="font-display mt-4 text-xl font-bold leading-snug text-navy">{projet.name}</h3>
        <p className="pretty mt-3 flex-1 text-base leading-relaxed text-muted">
          {projet.presentation}
        </p>
        <div className="mt-6">
          <Button href={`/projets#${projet.slug}`} variant="outline-dark" arrow>
            Découvrir
          </Button>
        </div>
      </div>
    </article>
  );
}