/**
 * Expertises ACIGI — source : document institutionnel, section 4.
 * Les icônes Lucide sont déclarées par nom et résolues côté composant.
 */
export type Expertise = {
  slug: string;
  number: string;
  title: string;
  short: string;
  detail: string;
  icon: string;
  points: string[];
};

export const expertises: Expertise[] = [
  {
    slug: "developpement-de-projets",
    number: "01",
    title: "Développement de projets",
    short: "Études préliminaires, faisabilité, structuration et préparation des projets.",
    detail:
      "Études préliminaires, faisabilité, structuration du projet, définition du périmètre technique et préparation des dossiers destinés aux investisseurs et prêteurs.",
    icon: "DraftingCompass",
    points: [
      "Études préliminaires et identification des opportunités",
      "Études de faisabilité technique et économique",
      "Définition du périmètre technique et contractuel",
      "Préparation des dossiers investisseurs et prêteurs",
    ],
  },
  {
    slug: "ingenierie-epc-co-epc",
    number: "02",
    title: "Ingénierie EPC / Co-EPC",
    short: "Coordination des études, achats, construction, montage, essais et mise en service.",
    detail:
      "Coordination des études, achats, construction, montage, essais et mise en service, directement ou avec des entreprises spécialisées et partenaires qualifiés.",
    icon: "HardHat",
    points: [
      "Coordination des études et de l'ingénierie de détail",
      "Achats et approvisionnement des équipements",
      "Construction, montage et essais",
      "Mise en service avec partenaires qualifiés",
    ],
  },
  {
    slug: "structuration-financiere",
    number: "03",
    title: "Structuration financière",
    short: "Coordination des fonds propres, dettes, financements concessionnels et garanties.",
    detail:
      "Structuration et coordination de fonds propres, quasi-fonds propres, dette senior, financements concessionnels, garanties et financements liés aux exportations, sous réserve des approbations des financeurs.",
    icon: "Landmark",
    points: [
      "Fonds propres et quasi-fonds propres",
      "Dette senior et financements concessionnels",
      "Garanties et financements export",
      "Modèles financiers et analyses de risques",
    ],
  },
  {
    slug: "credit-equipement",
    number: "04",
    title: "Crédit d'équipement",
    short: "Solutions de financement pour les machines, engins et équipements industriels ou de BTP.",
    detail:
      "Structuration de crédits fournisseurs, crédits d'achat, crédit-bail et solutions de financement des engins, machines et équipements industriels ou de BTP.",
    icon: "Container",
    points: [
      "Crédits fournisseurs et crédits d'achat",
      "Crédit-bail et leasing d'équipements",
      "Financement des engins et machines de BTP",
      "Solutions adaptées aux équipements industriels",
    ],
  },
  {
    slug: "participation-au-capital",
    number: "05",
    title: "Participation au capital",
    short: "Participation directe ou indirecte dans des projets industriels et d'infrastructures.",
    detail:
      "Prise de participations directes ou indirectes dans de grands projets industriels et d'infrastructures, via des structures adaptées, et participation à leur développement et à leur réalisation.",
    icon: "HandCoins",
    points: [
      "Prises de participations directes ou indirectes",
      "Véhicules d'investissement dédiés (SPV)",
      "Alignement des intérêts avec les projets",
      "Sous réserve des accords et autorisations applicables",
    ],
  },
  {
    slug: "accompagnement-operationnel",
    number: "06",
    title: "Accompagnement opérationnel",
    short: "Mise en service, organisation de l'exploitation, maintenance et valorisation des actifs.",
    detail:
      "Appui à la mise en service, à l'organisation de l'exploitation, à la maintenance et à la valorisation des actifs, selon le mandat convenu.",
    icon: "Settings",
    points: [
      "Appui à la mise en service",
      "Organisation de l'exploitation",
      "Maintenance et suivi des actifs",
      "Valorisation des actifs selon le mandat convenu",
    ],
  },
];