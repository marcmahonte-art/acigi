/**
 * Secteurs d'intervention — source : document institutionnel, section 5.
 * Sept pôles sectoriels complémentaires.
 */
export type Secteur = {
  slug: string;
  number: string;
  title: string;
  short: string;
  image: string;
  alt: string;
  items: string[];
};

export const secteurs: Secteur[] = [
  {
    slug: "industrie",
    number: "01",
    title: "Industrie",
    short:
      "Cimenteries, clinker, acier, matériaux de construction, complexes industriels et préfabrication.",
    image: "/images/sector-industrie.jpg",
    alt: "Plateforme industrielle intégrée en Afrique : silos, convoyeurs et halls de production",
    items: [
      "Cimenteries et production de clinker",
      "Acier et matériaux de construction",
      "Complexes industriels intégrés et plateformes de transformation",
      "Béton prêt à l'emploi, préfabrication et produits finis",
      "Chaînes de montage d'engins et de tracteurs industriels",
      "Abattoirs frigorifiques",
    ],
  },
  {
    slug: "immobilier-btp",
    number: "02",
    title: "Immobilier & BTP",
    short: "Logements, programmes immobiliers, routes, ponts et zones industrielles.",
    image: "/images/sector-immobilier.jpg",
    alt: "Programme immobilier en construction en Afrique de l'Ouest : grues et immeubles résidentiels",
    items: [
      "Logements sociaux, économiques, moyen et haut standing",
      "Projets immobiliers mixtes et aménagements urbains",
      "Routes, ponts, ouvrages d'art et infrastructures connexes",
      "Zones industrielles, logistiques et d'activités",
    ],
  },
  {
    slug: "energie-petrole",
    number: "03",
    title: "Énergie & pétrole",
    short:
      "Raffineries, pipelines, dépôts, production thermique et énergies renouvelables.",
    image: "/images/sector-energie.jpg",
    alt: "Infrastructures énergétiques au crépuscule : centrale thermique et champ de panneaux solaires",
    items: [
      "Raffineries et infrastructures de transformation",
      "Dépôts, pipelines et installations pétrolières et gazières",
      "Production énergétique thermique, hybride et renouvelable",
      "Solutions énergétiques pour complexes industriels",
    ],
  },
  {
    slug: "mines",
    number: "04",
    title: "Mines",
    short:
      "Infrastructures minières, transformation et valorisation locale des ressources naturelles.",
    image: "/images/sector-mines.jpg",
    alt: "Mine à ciel ouvert en Afrique : tombereaux jaunes sur gradins et paysage de terre rouge",
    items: [
      "Infrastructures minières et exploitation",
      "Transformation et valorisation locale des ressources naturelles",
      "Unités de raffinage et de traitement, notamment antimoine et autres minerais",
      "Logistique et équipements miniers",
    ],
  },
  {
    slug: "agro-industrie",
    number: "05",
    title: "Agro-industrie",
    short:
      "Transformation agricole, minoteries, huiles, pâtes alimentaires et valorisation des matières premières.",
    image: "/images/sector-agro.jpg",
    alt: "Complexe agro-industriel en Afrique : silos à grains, minoterie et champs de céréales",
    items: [
      "Transformation de tomate et de produits agricoles",
      "Minoteries et production de farine de blé",
      "Fabrication de pâtes alimentaires",
      "Transformation des oléagineux et production d'huile",
      "Valorisation du cacao, du maïs, du riz et de l'arachide",
    ],
  },
  {
    slug: "telecommunications-digital",
    number: "06",
    title: "Télécommunications & digital",
    short:
      "Réseaux internet, infrastructures numériques et connectivité des zones industrielles.",
    image: "/images/sector-telecom.jpg",
    alt: "Infrastructure de télécommunications en Afrique : pylône et technicien fibre optique",
    items: [
      "Réseaux internet et Wi-Fi",
      "Connectivité des programmes immobiliers et zones industrielles",
      "Infrastructures numériques et services digitaux associés",
    ],
  },
  {
    slug: "formation-capital-humain",
    number: "07",
    title: "Formation & capital humain",
    short: "Formation des opérateurs, techniciens, ingénieurs et cadres.",
    image: "/images/sector-formation.jpg",
    alt: "Atelier de formation technique en Afrique : stagiaires autour de machines industrielles",
    items: [
      "Formation des opérateurs de production",
      "Formation des techniciens et agents de maintenance",
      "Formation des ingénieurs et cadres",
      "Recyclage professionnel et transfert de compétences",
    ],
  },
];