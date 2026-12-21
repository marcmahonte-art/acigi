import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Expertise } from "@/data/expertises";
import { DataIcon } from "@/components/ui/DataIcon";

export function ExpertiseCard({ expertise }: { expertise: Expertise }) {
  return (
    <article className="group flex h-full flex-col rounded-md border border-line bg-paper p-7 transition-shadow duration-300 hover:shadow-lift md:p-8">
      <div className="flex items-center justify-between">
        <span className="flex size-12 items-center justify-center rounded-sm bg-navy text-yellow">
          <DataIcon name={expertise.icon} className="size-6" />
        </span>
        <span className="font-mono text-sm text-muted">{expertise.number}</span>
      </div>
      <h3 className="font-display mt-6 text-xl font-bold text-navy">{expertise.title}</h3>
      <p className="pretty mt-3 flex-1 text-base leading-relaxed text-muted">
        {expertise.short}
      </p>
      <Link
        href={`/expertises#${expertise.slug}`}
        className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-action transition-colors hover:text-action-hover"
      >
        En savoir plus
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </article>
  );
}