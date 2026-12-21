import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { expertises } from "@/data/expertises";
import { secteurs } from "@/data/secteurs";
import { DataIcon } from "@/components/ui/DataIcon";

export function MegaMenu({ type }: { type: "expertises" | "secteurs" }) {
  if (type === "expertises") {
    return (
      <div className="container-site grid grid-cols-3 gap-x-8 gap-y-2 py-8">
        {expertises.map((e) => (
          <Link
            key={e.slug}
            href={`/expertises#${e.slug}`}
            className="group flex items-start gap-4 rounded-md p-3 transition-colors hover:bg-paper/5"
          >
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-sm bg-paper/8 text-blue">
              <DataIcon name={e.icon} className="size-5" />
            </span>
            <span>
              <span className="flex items-center gap-1.5 font-display text-sm font-semibold text-paper">
                {e.title}
                <ArrowUpRight aria-hidden className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              <span className="mt-1 block text-sm leading-snug text-gray">{e.short}</span>
            </span>
          </Link>
        ))}
        <div className="col-span-3 mt-4 border-t border-navy-line pt-4">
          <Link
            href="/expertises"
            className="font-mono text-xs uppercase tracking-[0.18em] text-blue hover:text-paper"
          >
            Toutes nos expertises →
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="container-site grid grid-cols-4 gap-x-8 gap-y-2 py-8">
      {secteurs.map((s) => (
        <Link
          key={s.slug}
          href={`/secteurs#${s.slug}`}
          className="group rounded-md p-3 transition-colors hover:bg-paper/5"
        >
          <span className="font-mono text-xs text-yellow">{s.number}</span>
          <span className="mt-1 flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-wide text-paper">
            {s.title}
            <ArrowUpRight aria-hidden className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
          </span>
          <span className="mt-1 block text-sm leading-snug text-gray">{s.short}</span>
        </Link>
      ))}
      <div className="flex items-end p-3">
        <Link
          href="/secteurs"
          className="font-mono text-xs uppercase tracking-[0.18em] text-blue hover:text-paper"
        >
          Tous les secteurs →
        </Link>
      </div>
    </div>
  );
}