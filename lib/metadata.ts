import { withBasePath } from "@/lib/paths";
import type { Metadata } from "next";
import { site } from "@/data/site";

const BASE_URL = site.url;
// La base de métadonnées est l'origine : le basePath `/acigi` est déjà porté
// par les URL absolues (site.url) et par withBasePath() pour les assets.
const METADATA_ORIGIN = new URL(BASE_URL).origin;

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const fullTitle =
    path === "/"
      ? `${title} — ${site.signature}`
      : `${title} | ${site.name}`;
  const url = `${BASE_URL}${path}`;
  return {
    title: fullTitle,
    description,
    keywords: [
      "ingénierie en Afrique",
      "industrialisation de l'Afrique",
      "développement de projets industriels",
      "financement de projets d'infrastructures",
      "ingénierie EPC",
      "Co-EPC",
      "structuration financière de projets",
      "développement immobilier",
      ...keywords,
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: withBasePath("/brand/og-image.png"), width: 1200, height: 630, alt: site.legalName }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [withBasePath("/brand/og-image.png")],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(METADATA_ORIGIN),
  title: {
    default: `${site.name} — ${site.signature}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  icons: { icon: withBasePath("/icon.png") },
};