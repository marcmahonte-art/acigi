import { withBasePath } from "@/lib/paths";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { site, footerNav, footerExpertises } from "@/data/site";
import { formatPhoneHref } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-paper">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <Image
            src={withBasePath("/brand/acigi-footer-white.png")}
            alt="Logo ACIGI, Alpha Complexe Ingénierie Groupe International"
            width={790}
            height={801}
            className="h-32 w-auto md:h-36"
          />
          <p className="pretty mt-6 max-w-sm text-sm leading-relaxed text-gray">
            {site.positioning}. {site.signature}.
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-gray">
            {site.zones.join(" · ")}
          </p>
        </div>

        <nav aria-label="Navigation de pied de page" className="lg:col-span-2">
          <h3 className="eyebrow text-yellow">Navigation</h3>
          <ul className="mt-5 space-y-2.5">
            {footerNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-gray transition-colors hover:text-paper">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Expertises et informations" className="lg:col-span-3">
          <h3 className="eyebrow text-yellow">Le groupe</h3>
          <ul className="mt-5 space-y-2.5">
            {footerExpertises.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-gray transition-colors hover:text-paper">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="eyebrow text-yellow">Contact</h3>
          <address className="mt-5 space-y-3 not-italic">
            <p className="flex items-start gap-3 text-sm leading-relaxed text-gray">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-blue" />
              <span>
                Siège : {site.headquarters}
              </span>
            </p>
            {site.phones.map((p) => (
              <p key={p}>
                <a href={formatPhoneHref(p)} className="flex items-center gap-3 text-sm text-gray transition-colors hover:text-paper">
                  <Phone aria-hidden className="size-4 shrink-0 text-blue" />
                  <span className="font-mono">{p}</span>
                </a>
              </p>
            ))}
          </address>
        </div>
      </div>

      <div className="border-t border-navy-line">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-gray md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name}, {site.legalName}. Tous droits réservés.
          </p>
          <p className="flex gap-5">
            <Link href="/mentions-legales" className="transition-colors hover:text-paper">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="transition-colors hover:text-paper">
              Politique de confidentialité
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}