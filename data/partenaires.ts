/**
 * Partenaires — aucun partenaire inventé.
 * Ajouter un logo : déposer le fichier dans /public/brand/partners,
 * puis ajouter une entrée { name, logo, category, href } ci-dessous.
 * Tant que la liste est vide, le site affiche un état « alliances en construction ».
 */
export type Partenaire = {
  name: string;
  logo: string;
  category: "Institutionnel" | "Financier" | "Industriel" | "Technique";
  href?: string;
};

export const partenaires: Partenaire[] = []; // en attente de logos validés par ACIGI

export const partnerCategories = [
  {
    label: "Institutionnels",
    description: "Gouvernements, institutions publiques et institutions de développement.",
  },
  {
    label: "Financiers",
    description: "Banques, fonds d'investissement et organismes de garantie.",
  },
  {
    label: "Industriels",
    description: "Groupes industriels, constructeurs et fournisseurs de technologies.",
  },
  {
    label: "Techniques",
    description: "Bureaux d'études, entreprises d'ingénierie et de construction.",
  },
];