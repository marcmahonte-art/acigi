import { MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { formatPhoneHref } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contacter ACIGI à Abidjan pour un projet industriel, immobilier, d'infrastructure ou un partenariat en Afrique.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Vous avez un projet structurant en Afrique ?"
        description="Échangeons sur vos ambitions industrielles, vos projets d'infrastructures et vos opportunités d'investissement."
      />

      <section className="bg-cream py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">
              Entrer en contact avec ACIGI
            </h2>
            <p className="pretty mt-5 text-sm leading-relaxed text-muted">
              Décrivez-nous votre projet dans le formulaire. Celui-ci prépare un message dans
              votre messagerie : aucune information n'est transmise à un serveur.
            </p>
            <address className="mt-10 space-y-6 not-italic">
              <div>
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-action">
                  <MapPin aria-hidden className="size-4" /> Siège
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy">{site.headquarters}</p>
              </div>
              <div>
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-action">
                  <Phone aria-hidden className="size-4" /> Téléphones
                </p>
                <div className="mt-2 space-y-1.5">
                  {site.phones.map((p) => (
                    <a
                      key={p}
                      href={formatPhoneHref(p)}
                      className="block font-mono text-sm text-navy hover:text-action"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-action">Zones d'intervention</p>
                <p className="mt-2 text-sm leading-relaxed text-navy">{site.zones.join(" · ")}</p>
              </div>
            </address>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}