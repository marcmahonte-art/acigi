/**
 * Actualités & publications.
 * RÈGLE : aucune actualité présentée comme réelle n'est inventée.
 * - `actualites` : vide tant qu'ACIGI n'a pas communiqué d'événements vérifiés.
 * - `perspectives` : analyses éditoriales rédigées pour le site, fondées sur le
 *   positionnement institutionnel (ce ne sont pas des événements annoncés).
 * La date est la date de publication du contenu sur le site.
 */
export type Article = {
  slug: string;
  category: "Actualité" | "Perspective" | "Publication";
  date: string; // ISO
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  body: string[];
  published: boolean;
};

export const actualites: Article[] = []; // en attente de communications vérifiées d'ACIGI

export const perspectives: Article[] = [
  {
    slug: "chaines-de-valeur-locales",
    category: "Perspective",
    date: "2026-12-21",
    title: "Chaînes de valeur locales : la transformation comme moteur d'industrialisation",
    excerpt:
      "Réduire la dépendance aux importations en reliant matières premières, transformation industrielle et marchés régionaux : la logique de projet qui guide ACIGI.",
    image: "/images/sector-agro.jpg",
    alt: "Complexe agro-industriel : silos à grains et champs de céréales en Afrique",
    body: [
      "L'industrialisation de l'Afrique ne se décrète pas : elle se construit projet par projet, en reliant ce que le continent produit à ce qu'il consomme. Lorsque la faisabilité le permet, ACIGI privilégie les complémentarités entre matières premières, transformation industrielle, fabrication de produits finis, infrastructures, logistique et marchés de consommation.",
      "Cette intégration des chaînes de valeur poursuit un objectif simple : créer de la valeur là où les ressources sont extraites et cultivées. Transformation des minerais, valorisation du cacao, du maïs, du riz ou de l'arachide, production de matériaux de construction : chaque maillon local renforce la suivante et réduit la dépendance aux importations.",
      "C'est aussi une condition de crédibilité financière. Un projet dont les débouchés commerciaux sont identifiés, dont l'approvisionnement est sécurisé et dont la logistique est pensée dès l'amont présente un profil de risque plus lisible pour les investisseurs et les prêteurs.",
    ],
    published: true,
  },
  {
    slug: "structuration-financiere-projets",
    category: "Perspective",
    date: "2026-12-21",
    title: "Structurer avant de financer : la discipline du project finance",
    excerpt:
      "Fonds propres, dette senior, financements concessionnels, garanties : pourquoi la structuration juridique et financière précède toute mobilisation de capitaux.",
    image: "/images/esg-gouvernance.jpg",
    alt: "Réunion de gouvernance : dirigeants et ingénieurs examinant des documents de projet",
    body: [
      "Un projet industriel ou d'infrastructure ne se finance pas sur une intention : il se finance sur une structure. Sociétés de projet dédiées (SPV), répartition claire des rôles entre promoteur, développeur, EPC, investisseurs et prêteurs, traçabilité des flux : ces choix juridiques et financiers déterminent la bancabilité de l'opération.",
      "ACIGI prépare les dossiers de financement, modèles financiers, plans d'affaires et analyses de risques en coordination avec banques, fonds d'investissement, institutions de financement du développement et organismes de garantie. Toute mobilisation de fonds demeure soumise aux procédures de diligence, aux approbations et à la signature des documents définitifs.",
      "Cette discipline protège toutes les parties : elle distingue les engagements de chaque opération, sécurise les flux et permet à chaque financeur d'évaluer son risque propre. C'est la condition d'un accès durable aux capitaux internationaux.",
    ],
    published: true,
  },
  {
    slug: "capital-humain-industriel",
    category: "Perspective",
    date: "2026-12-21",
    title: "Former les opérateurs, les techniciens et les cadres : le capital humain industriel",
    excerpt:
      "Une usine ne vaut que par les femmes et les hommes qui l'exploitent. La formation et le transfert de compétences au cœur du modèle ACIGI.",
    image: "/images/sector-formation.jpg",
    alt: "Stagiaires africains en atelier de formation technique autour de machines industrielles",
    body: [
      "Les capacités industrielles durables reposent d'abord sur des compétences locales. Former des opérateurs de production, des techniciens de maintenance, des ingénieurs et des cadres n'est pas un accessoire des projets : c'est une condition de leur exploitation et de leur performance dans la durée.",
      "Le pôle formation & capital humain d'ACIGI accompagne le recyclage professionnel et le transfert de compétences, en lien avec des institutions de formation et des partenaires industriels. Les coopérations académiques annoncées s'inscrivent dans cette logique de développement des compétences professionnelles.",
      "Création d'emplois, développement des compétences locales, santé et sécurité sur les sites, dialogue avec les communautés : l'approche sociale d'ACIGI prolonge l'investissement industriel par un investissement humain, mesurable à l'échelle de chaque territoire.",
    ],
    published: true,
  },
];

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}