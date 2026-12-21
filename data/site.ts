/**
 * Identité et coordonnées ACIGI.
 * Source : Presentation_institutionnelle_ACIGI_site_web.docx (source principale).
 * Les éléments marqués `aValider` proviennent d'autres supports (carte de visite)
 * et doivent être confirmés par ACIGI avant publication définitive.
 */
export const site = {
  name: "ACIGI",
  legalName: "Alpha Complexe Ingénierie Groupe International",
  signature: "Construire l'industrialisation de l'Afrique",
  positioning:
    "Plateforme panafricaine d'ingénierie, d'industrialisation et de structuration financière",
  description:
    "ACIGI développe, structure et accompagne la réalisation de projets industriels, immobiliers et d'infrastructures à forte valeur ajoutée sur le continent africain.",
  // URL de déploiement GitHub Pages (canonical / Open Graph / sitemap).
  // À remplacer par le domaine définitif d'ACIGI lors de sa mise en production.
  url: "https://marcmahonte-art.github.io/acigi",
  urlAValider: true, // domaine définitif ACIGI à confirmer
  headquarters: "Abidjan, République de Côte d'Ivoire",
  zones: ["Afrique de l'Ouest", "Afrique Centrale", "Afrique de l'Est"],
  phones: ["+225 07 03 79 41 23", "+235 66 23 45 76"],
  email: {
    value: "maimianialpha@gmail.com",
    aValider: true, // adresse de la carte de visite — à confirmer avant publication
  },
  pdg: {
    name: "M. Maimian Alpha Rodrigue",
    role: "Président-Directeur Général",
    published: true,
  },
  specialAdvisor: {
    name: "Dr GUETO TIRAYNA",
    role: "Conseiller spécial du PDG — fonction institutionnelle indiquée dans les éléments transmis",
    published: false, // qualité et fonction à confirmer et autoriser avant publication
    aValider: true,
  },
  socials: [] as { label: string; href: string }[], // aucun réseau confirmé à ce jour
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const mainNav: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Le groupe", href: "/a-propos" },
  { label: "Expertises", href: "/expertises" },
  { label: "Secteurs", href: "/secteurs" },
  { label: "Projets", href: "/projets" },
  { label: "Actualités", href: "/actualites" },
];

export const footerNav = [
  { label: "Accueil", href: "/" },
  { label: "Le groupe", href: "/a-propos" },
  { label: "Expertises", href: "/expertises" },
  { label: "Secteurs", href: "/secteurs" },
  { label: "Projets", href: "/projets" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

export const footerExpertises = [
  { label: "Ingénierie & financement", href: "/ingenierie-financement" },
  { label: "Développement durable (ESG)", href: "/developpement-durable" },
  { label: "Partenaires", href: "/partenaires" },
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/confidentialite" },
];