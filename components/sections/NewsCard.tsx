import { withBasePath } from "@/lib/paths";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { type Article, formatDate } from "@/data/actualites";
import { Badge } from "@/components/ui/Badge";

export function NewsCard({ article }: { article: Article }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-paper transition-shadow duration-300 hover:shadow-lift">
      <div className="reveal-img relative aspect-[16/10] overflow-hidden">
        <Image
          src={withBasePath(article.image)}
          alt={article.alt}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="flex items-center gap-3">
          <Badge tone={article.category === "Perspective" ? "green" : "blue"}>{article.category}</Badge>
          <time dateTime={article.date} className="font-mono text-xs text-muted">
            {formatDate(article.date)}
          </time>
        </p>
        <h3 className="font-display balance mt-4 text-lg font-bold leading-snug text-navy">
          {article.title}
        </h3>
        <p className="pretty mt-3 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
        <Link
          href={`/actualites#${article.slug}`}
          className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold text-action transition-colors hover:text-action-hover"
        >
          Lire la perspective
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}