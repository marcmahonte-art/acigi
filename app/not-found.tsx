import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Page introuvable",
  description: "Cette page n'existe pas ou n'est plus disponible sur le site ACIGI.",
  path: "/404",
});

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-navy pt-32">
      <div className="container-site container-read">
        <p className="eyebrow text-yellow">Erreur 404</p>
        <h1 className="font-display mt-5 max-w-2xl text-4xl font-extrabold leading-tight text-paper md:text-6xl">
          Cette page n'est pas disponible
        </h1>
        <p className="pretty mt-6 max-w-xl text-base leading-relaxed text-gray">
          Le lien est peut-être obsolète. Retrouvez l'essentiel de nos activités depuis
          l'accueil ou explorez nos expertises.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Button href="/" variant="accent" arrow>
            Retour à l'accueil
          </Button>
          <Button href="/expertises" variant="outline-light" arrow>
            Nos expertises
          </Button>
        </div>
        <p className="mt-10 text-xs text-gray">
          <Link href="/contact" className="underline underline-offset-4 hover:text-paper">
            Nous contacter
          </Link>
        </p>
      </div>
    </section>
  );
}