import { withBasePath } from "@/lib/paths";
import Image from "next/image";
import { Check } from "lucide-react";
import type { ESGAxis } from "@/data/institutionnel";
import { DataIcon } from "@/components/ui/DataIcon";

const letterTone: Record<string, string> = {
  E: "bg-green text-paper",
  S: "bg-blue text-paper",
  G: "bg-yellow text-navy",
};

export function ESGCard({ axis }: { axis: ESGAxis }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-paper transition-shadow duration-300 hover:shadow-lift">
      <div className="reveal-img relative aspect-[16/9] overflow-hidden">
        <Image
          src={withBasePath(axis.image)}
          alt={axis.alt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-center gap-3">
          <span className={`flex size-10 items-center justify-center rounded-sm font-display text-lg font-extrabold ${letterTone[axis.letter]}`}>
            {axis.letter}
          </span>
          <h3 className="font-display flex items-center gap-2 text-xl font-bold text-navy">
            <DataIcon name={axis.icon} className="size-5 text-action" />
            {axis.title}
          </h3>
        </div>
        <ul className="mt-5 space-y-3">
          {axis.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-green" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}