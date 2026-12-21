/**
 * Projets et initiatives — source : document institutionnel, section 11.
 * RÈGLE : aucun projet n'est présenté comme achevé, aucun montant, date,
 * partenaire confirmé ou chiffre de performance n'est inventé.
 * `statusVerified: false` tant que les documents sociaux et contractuels
 * n'ont pas été validés par ACIGI.
 */
export type Projet = {
  slug: string;
  name: string;
  secteur: string;
  image: string;
  alt: string;
  presentation: string;
  status: string;
  statusVerified: boolean;
  note?: string;
};

export const projets: Projet[] = [
  {
    slug: "sino-ivoire-cement-plant",
    name: "Sino-Ivoire Cement Plant",
    secteur: "Industrie",
    image: "/images/project-cement.jpg",
    alt: "Cimenterie en construction : tour de préchauffage en acier, grues et silos en béton",
    presentation:
      "Projet de cimenterie présenté comme une participation stratégique d'ACIGI, avec une perspective d'approvisionnement des plateformes industrielles downstream.",
    status: "Initiative — en structuration",
    statusVerified: false,
    note: "La participation annoncée et les accords d'offtake doivent être confirmés par les documents sociaux et contractuels avant toute communication engageant le groupe.",
  },
  {
    slug: "complexe-industriel-acigi-ivoire",
    name: "Complexe industriel intégré — ACIGI Ivoire",
    secteur: "Industrie",
    image: "/images/project-complex.jpg",
    alt: "Usine de produits finis en béton : blocs, tuyaux et produits préfabriqués dans une cour de production",
    presentation:
      "Projet de plateforme de transformation du ciment en produits finis destinés notamment aux marchés des infrastructures, du BTP et de l'énergie.",
    status: "Initiative — en structuration",
    statusVerified: false,
  },
  {
    slug: "projets-routiers-logistiques",
    name: "Projets routiers et logistiques",
    secteur: "Immobilier & BTP",
    image: "/images/project-road.jpg",
    alt: "Construction routière en Afrique : route neuve dans la savane et piles de pont en chantier",
    presentation:
      "Développement envisagé de zones d'activités industrielles, d'infrastructures routières et de plateformes logistiques.",
    status: "Initiative — en développement",
    statusVerified: false,
  },
  {
    slug: "programmes-immobiliers",
    name: "Programmes immobiliers",
    secteur: "Immobilier & BTP",
    image: "/images/project-housing.jpg",
    alt: "Programme résidentiel moderne en Afrique de l'Ouest : immeubles avec balcons et cour paysagée",
    presentation:
      "Développement et accompagnement de programmes résidentiels et de projets mixtes, avec structuration technique, financière et opérationnelle.",
    status: "Initiative — en développement",
    statusVerified: false,
  },
  {
    slug: "partenariats-academiques-formation",
    name: "Partenariats académiques et formation",
    secteur: "Formation & capital humain",
    image: "/images/project-academic.jpg",
    alt: "Intervenant en costume présentant un schéma sur un tableau blanc lors d'une session de formation",
    presentation:
      "Coopérations présentées avec des institutions de formation pour le développement des compétences professionnelles.",
    status: "Initiative — en structuration",
    statusVerified: false,
    note: "Les coopérations annoncées, notamment avec l'Université Saint Dominique d'Afrique de l'Ouest, doivent être confirmées avant publication détaillée.",
  },
];