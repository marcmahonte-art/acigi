import { withBasePath } from "@/lib/paths";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Secteur } from "@/data/secteurs";
import { cn } from "@/lib/utils";

export function SectorCard({
  secteur,
  className,
  wide = false,
}: {
  secteur: Secteur;
  className?: string;
  wide?: boolean;
}) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-md border border-navy-line bg-navy-soft transition-shadow duration-300 hover:shadow-lift",
        className
      )}
    >
      <div className={cn("reveal-img relative overflow-hidden", wide ? "aspect-[16/9]" : "aspect-[16/10]")}>
        <Image
          src={withBasePath(secteur.image)}
          alt={secteur.alt}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-4 top-4 rounded-sm bg-navy/80 px-2.5 py-1 font-mono text-xs text-yellow backdrop-blur-sm">
          {secteur.number}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-bold uppercase tracking-wide text-paper">
          {secteur.title}
        </h3>
        <p className="pretty mt-2.5 flex-1 text-sm leading-relaxed text-gray">{secteur.short}</p>
        <Link
          href={`/secteurs#${secteur.slug}`}
          className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-blue transition-colors hover:text-paper"
        >
          En savoir plus
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}