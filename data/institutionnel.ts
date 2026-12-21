/** ESG — source : document institutionnel, section 12. */
export type ESGAxis = {
  slug: string;
  letter: string;
  title: string;
  icon: string;
  image: string;
  alt: string;
  points: string[];
};

export const esgAxes: ESGAxis[] = [
  {
    slug: "environnement",
    letter: "E",
    title: "Environnement",
    icon: "Leaf",
    image: "/images/esg-environnement.jpg",
    alt: "Gestion de l'eau sur un site industriel africain : bassins de traitement et végétation",
    points: [
      "Évaluation et maîtrise des impacts environnementaux",
      "Gestion de l'eau, des déchets, des émissions atmosphériques, du bruit et de l'énergie",
      "Réduction des émissions et solutions techniques sobres",
      "Recherche de matériaux durables",
    ],
  },
  {
    slug: "social",
    letter: "S",
    title: "Social",
    icon: "Users",
    image: "/images/esg-social.jpg",
    alt: "Équipe de chantier africaine en équipements de sécurité, dont une femme ingénieure",
    points: [
      "Création d'emplois et développement des compétences locales",
      "Santé, sécurité et conditions de travail sur les sites",
      "Dialogue avec les communautés",
      "Mécanismes de traitement des plaintes",
    ],
  },
  {
    slug: "gouvernance",
    letter: "G",
    title: "Gouvernance",
    icon: "ShieldCheck",
    image: "/images/esg-gouvernance.jpg",
    alt: "Réunion de gouvernance autour de documents de projet et de tableaux financiers",
    points: [
      "Transparence des décisions et traçabilité des opérations",
      "Prévention de la corruption et conformité",
      "Gestion des conflits d'intérêts et des risques",
      "Contrôles, audits et reporting proportionnés aux exigences des projets",
    ],
  },
];

/** Cycle de vie des projets — source : brief, section 06. */
export const cycleSteps = [
  { number: "01", title: "Identification des opportunités" },
  { number: "02", title: "Études et faisabilité" },
  { number: "03", title: "Ingénierie et conception" },
  { number: "04", title: "Structuration juridique et financière" },
  { number: "05", title: "Mobilisation des partenaires et capitaux" },
  { number: "06", title: "Réalisation et mise en service" },
  { number: "07", title: "Exploitation et valorisation des actifs" },
];

/** Valeurs fondamentales — source : document institutionnel, section 14. */
export const valeurs = [
  { title: "Intégrité", text: "Agir avec éthique, responsabilité et transparence dans les relations d'affaires." },
  { title: "Excellence", text: "Rechercher la qualité technique, la rigueur de gestion et la performance opérationnelle." },
  { title: "Durabilité", text: "Prendre en compte les impacts économiques, sociaux et environnementaux à long terme." },
  { title: "Innovation", text: "Promouvoir des solutions adaptées aux réalités et opportunités des marchés africains." },
  { title: "Partenariat", text: "Construire des relations équilibrées et durables avec les acteurs publics et privés." },
];

/** Mission & vision — source : document institutionnel, section 3. */
export const mission =
  "Concevoir, développer, structurer, financer et contribuer à la réalisation de projets d'envergure dans les secteurs de l'industrie, de l'énergie, des mines, de l'agro-industrie, de l'immobilier et des infrastructures. ACIGI recherche une création de valeur durable pour les États, les communautés locales, les investisseurs et les partenaires techniques et financiers.";

export const vision =
  "Devenir une plateforme panafricaine de référence en ingénierie intégrée et en développement de projets structurants, capable de fédérer capitaux, technologies, expertises et partenaires pour accélérer l'industrialisation durable de l'Afrique.";

export const ambition =
  "Notre ambition est de fédérer capitaux, technologies, expertises et partenaires pour développer des capacités industrielles durables et renforcer les chaînes de valeur locales et régionales.";

/** Structuration SPV — source : document institutionnel, section 7. */
export const spvPrinciples = [
  "Une entité dédiée par projet ou par actif, selon la structuration retenue.",
  "Autonomie juridique, financière, comptable et opérationnelle dans les limites des statuts et contrats applicables.",
  "Identification et traçabilité des recettes, dépenses, sûretés et engagements du projet.",
  "Sécurisation et contrôle des flux financiers au moyen de comptes et mécanismes contractuels adaptés.",
  "Répartition claire des rôles entre promoteur, développeur, EPC/Co-EPC, investisseurs, prêteurs, fournisseurs et exploitants.",
];

/** Mobilisation de fonds — source : document institutionnel, section 8. */
export const financementItems = [
  "Structuration de financements de type Project Finance et financement d'actifs.",
  "Préparation et coordination de levées de dette bancaire internationale et de financements institutionnels.",
  "Mobilisation de fonds propres et de quasi-fonds propres.",
  "Structuration de crédits d'équipement, crédits fournisseurs, financements export et solutions de leasing.",
  "Étude de mécanismes de refinancement, y compris pour les programmes immobiliers et leurs acquéreurs.",
  "Coordination avec des banques, fonds d'investissement, institutions de financement du développement et organismes de garantie.",
  "Préparation des dossiers de financement, modèles financiers, plans d'affaires, analyses de risques et mécanismes de suivi.",
];

/** Positionnement stratégique — source : document institutionnel, section 13. */
export const axesStrategiques = [
  "Contribuer à l'industrialisation et à la transformation locale des matières premières africaines.",
  "Développer des infrastructures et capacités de production répondant aux besoins des marchés régionaux.",
  "Réduire la dépendance aux importations par la création de chaînes de valeur locales et régionales.",
  "Structurer des projets capables d'attirer des partenaires industriels, investisseurs et financeurs.",
  "Déployer des modèles de projets reproductibles dans plusieurs pays africains.",
  "Renforcer les compétences locales par la formation, le transfert de technologies et le partenariat.",
];