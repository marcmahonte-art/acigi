/**
 * Assistant de démonstration — version présentation (sans appel à un modèle IA).
 * Toutes les réponses sont issues exclusivement des contenus institutionnels
 * validés présents dans /data. Aucun chiffre, partenaire, projet achevé,
 * financement confirmé ou certification n'est inventé.
 */
export type AssistantAnswer = {
  id: string;
  keywords: string[];
  answer: string;
  links?: { label: string; href: string }[];
};

export const assistantIntro =
  "Bonjour. Je suis l'assistant de démonstration d'ACIGI. Posez-moi une question sur le groupe, ses expertises, ses secteurs d'intervention ou son approche.";

export const assistantSuggestions = [
  "Qui est ACIGI ?",
  "Quelles sont vos expertises ?",
  "Dans quels secteurs intervenez-vous ?",
  "Comment contacter ACIGI ?",
];

export const assistantFallback =
  "Je ne dispose pas de réponse vérifiée sur ce point dans cette version de démonstration. Vous pouvez me demander des précisions sur le groupe, les expertises, les secteurs, l'approche ESG ou les coordonnées, ou écrire directement à ACIGI via le formulaire de contact.";

export const assistantAnswers: AssistantAnswer[] = [
  {
    id: "demo",
    keywords: [
      "demo",
      "démonstration",
      "factice",
      "faux",
      "simulation",
      "ia en direct",
      "comment ça marche",
      "comment ca marche",
      "vrai ou faux",
    ],
    answer:
      "Cette bulle est une version de démonstration destinée à la présentation du site. Les réponses sont préparées à partir des contenus institutionnels validés d'ACIGI : il n'y a pas d'appel à un modèle d'IA en direct ni de réponse générée à la volée.",
  },
  {
    id: "bonjour",
    keywords: ["bonjour", "salut", "hello", "merci", "bienvenue"],
    answer:
      "Bonjour et bienvenue sur le site d'ACIGI. Je peux vous présenter le groupe, ses six expertises, ses sept pôles sectoriels, sa démarche ESG ou ses coordonnées. Que souhaitez-vous découvrir ?",
  },
  {
    id: "signature",
    keywords: ["signature", "devise", "slogan", "industrialisation de l'afrique"],
    answer:
      "La signature d'ACIGI est : « Construire l'industrialisation de l'Afrique ».",
    links: [{ label: "Découvrir le groupe", href: "/a-propos" }],
  },
  {
    id: "qui-est-acigi",
    keywords: [
      "qui est",
      "qui etes",
      "qui êtes",
      "presentation",
      "présentation",
      "acigi",
      "alpha complexe",
      "groupe",
      "a propos",
      "à propos",
    ],
    answer:
      "ACIGI — Alpha Complexe Ingénierie Groupe International — est une plateforme panafricaine d'ingénierie, d'industrialisation et de structuration financière. Elle développe, structure et accompagne la réalisation de projets industriels, immobiliers et d'infrastructures à forte valeur ajoutée sur le continent africain. Son siège est à Abidjan, en République de Côte d'Ivoire.",
    links: [{ label: "Le groupe", href: "/a-propos" }],
  },
  {
    id: "mission",
    keywords: ["mission", "raison d'etre", "raison d'être", "objet"],
    answer:
      "ACIGI a pour mission de concevoir, développer, structurer, financer et contribuer à la réalisation de projets d'envergure dans les secteurs de l'industrie, de l'énergie, des mines, de l'agro-industrie, de l'immobilier et des infrastructures, avec l'objectif d'une création de valeur durable pour les États, les communautés locales, les investisseurs et les partenaires techniques et financiers.",
    links: [{ label: "Le groupe", href: "/a-propos" }],
  },
  {
    id: "vision",
    keywords: ["vision", "ambition", "objectif", "avenir"],
    answer:
      "ACIGI vise à devenir une plateforme panafricaine de référence en ingénierie intégrée et en développement de projets structurants, capable de fédérer capitaux, technologies, expertises et partenaires pour accélérer l'industrialisation durable de l'Afrique.",
    links: [{ label: "Le groupe", href: "/a-propos" }],
  },
  {
    id: "valeurs",
    keywords: ["valeurs", "principes", "ethique", "éthique", "integrite", "intégrité"],
    answer:
      "Les valeurs fondamentales d'ACIGI sont : Intégrité, Excellence, Durabilité, Innovation et Partenariat.",
    links: [{ label: "Le groupe", href: "/a-propos" }],
  },
  {
    id: "expertises",
    keywords: [
      "expertise",
      "expertises",
      "que faites vous",
      "que faites-vous",
      "services",
      "activites",
      "activités",
      "metiers",
      "métiers",
      "savoir faire",
    ],
    answer:
      "ACIGI articule son intervention autour de six expertises : 01 Développement de projets, 02 Ingénierie EPC / Co-EPC, 03 Structuration financière, 04 Crédit d'équipement, 05 Participation au capital et 06 Accompagnement opérationnel.",
    links: [{ label: "Voir les expertises", href: "/expertises" }],
  },
  {
    id: "developpement-projets",
    keywords: ["développement de projets", "developpement de projets", "faisabilite", "faisabilité", "etudes preliminaires", "études préliminaires"],
    answer:
      "Le développement de projets couvre les études préliminaires, les études de faisabilité technique et économique, la définition du périmètre technique et contractuel, ainsi que la préparation des dossiers destinés aux investisseurs et prêteurs.",
    links: [{ label: "Expertises", href: "/expertises" }],
  },
  {
    id: "epc",
    keywords: ["epc", "co-epc", "coordination", "construction", "mise en service", "chantier"],
    answer:
      "L'ingénierie EPC / Co-EPC assure la coordination des études, des achats, de la construction, du montage, des essais et de la mise en service, directement ou avec des entreprises spécialisées et des partenaires qualifiés.",
    links: [{ label: "Expertises", href: "/expertises" }],
  },
  {
    id: "financement",
    keywords: [
      "structuration financière",
      "structuration financiere",
      "financement",
      "financer",
      "project finance",
      "fonds propres",
      "dette",
      "levée",
      "levee",
      "banques",
      "investisseurs",
      "ingenierie et financement",
    ],
    answer:
      "ACIGI coordonne la structuration de fonds propres, de quasi-fonds propres, de dette senior, de financements concessionnels, de garanties et de financements liés aux exportations, sous réserve des approbations des financeurs. Le groupe prépare également les dossiers, modèles financiers, plans d'affaires et analyses de risques.",
    links: [{ label: "Ingénierie & financement", href: "/ingenierie-financement" }],
  },
  {
    id: "credit-equipement",
    keywords: ["crédit d'équipement", "credit d'equipement", "leasing", "credit-bail", "machines", "engins", "équipements"],
    answer:
      "Le crédit d'équipement vise à structurer des crédits fournisseurs, crédits d'achat, crédit-bail et solutions de financement pour les engins, machines et équipements industriels ou de BTP.",
    links: [{ label: "Expertises", href: "/expertises" }],
  },
  {
    id: "participation-capital",
    keywords: ["participation au capital", "prise de participation", "capital", "spv", "vehicule", "véhicule"],
    answer:
      "ACIGI peut prendre des participations directes ou indirectes dans de grands projets industriels et d'infrastructures, via des structures dédiées de type SPV, sous réserve des accords et autorisations applicables. Chaque SPV est une entité dédiée, autonome dans les limites de ses statuts et contrats, avec traçabilité des flux et répartition claire des rôles.",
    links: [{ label: "Ingénierie & financement", href: "/ingenierie-financement" }],
  },
  {
    id: "accompagnement",
    keywords: ["accompagnement opérationnel", "exploitation", "maintenance", "valorisation des actifs", "operationnel"],
    answer:
      "L'accompagnement opérationnel porte sur l'appui à la mise en service, l'organisation de l'exploitation, la maintenance et la valorisation des actifs, selon le mandat convenu.",
    links: [{ label: "Expertises", href: "/expertises" }],
  },
  {
    id: "secteurs",
    keywords: [
      "secteurs",
      "secteur",
      "pôles",
      "poles",
      "intervenez",
      "intervention",
      "domaines",
    ],
    answer:
      "ACIGI intervient dans sept pôles sectoriels : Industrie, Immobilier & BTP, Énergie & pétrole, Mines, Agro-industrie, Télécommunications & digital, et Formation & capital humain.",
    links: [{ label: "Voir les secteurs", href: "/secteurs" }],
  },
  {
    id: "industrie",
    keywords: ["industrie", "cimenterie", "ciment", "clinker", "acier", "préfabrication", "prefab"],
    answer:
      "Le pôle Industrie couvre notamment les cimenteries et la production de clinker, l'acier et les matériaux de construction, les complexes industriels intégrés, le béton prêt à l'emploi et la préfabrication, les chaînes de montage d'engins et de tracteurs industriels, ainsi que les abattoirs frigorifiques.",
    links: [{ label: "Secteurs", href: "/secteurs" }],
  },
  {
    id: "immobilier",
    keywords: ["immobilier", "btp", "logement", "logements", "routes", "ponts", "zones industrielles"],
    answer:
      "Le pôle Immobilier & BTP comprend les logements sociaux, économiques, moyen et haut standing, les projets immobiliers mixtes et aménagements urbains, les routes, ponts et ouvrages d'art, ainsi que les zones industrielles, logistiques et d'activités.",
    links: [{ label: "Secteurs", href: "/secteurs" }],
  },
  {
    id: "energie",
    keywords: ["énergie", "energie", "pétrole", "petrole", "raffinerie", "pipeline", "solaire", "renouvelable"],
    answer:
      "Le pôle Énergie & pétrole couvre les raffineries et infrastructures de transformation, les dépôts, pipelines et installations pétrolières et gazières, la production énergétique thermique, hybride et renouvelable, et les solutions énergétiques pour complexes industriels.",
    links: [{ label: "Secteurs", href: "/secteurs" }],
  },
  {
    id: "mines",
    keywords: ["mines", "minier", "minerais", "antimoine", "valorisation locale"],
    answer:
      "Le pôle Mines concerne les infrastructures minières et l'exploitation, la transformation et la valorisation locale des ressources naturelles, les unités de raffinage et de traitement (notamment antimoine et autres minerais), ainsi que la logistique et les équipements miniers.",
    links: [{ label: "Secteurs", href: "/secteurs" }],
  },
  {
    id: "agro",
    keywords: ["agro", "agricole", "minoterie", "farine", "pâtes", "pates", "huile", "cacao", "arachide", "tomate"],
    answer:
      "Le pôle Agro-industrie couvre la transformation de tomate et de produits agricoles, les minoteries et la farine de blé, la fabrication de pâtes alimentaires, la transformation des oléagineux et de l'huile, ainsi que la valorisation du cacao, du maïs, du riz et de l'arachide.",
    links: [{ label: "Secteurs", href: "/secteurs" }],
  },
  {
    id: "telecom",
    keywords: ["télécommunications", "telecommunications", "digital", "internet", "wifi", "fibre", "connectivité", "connectivite"],
    answer:
      "Le pôle Télécommunications & digital porte sur les réseaux internet et Wi-Fi, la connectivité des programmes immobiliers et zones industrielles, ainsi que les infrastructures numériques et services digitaux associés.",
    links: [{ label: "Secteurs", href: "/secteurs" }],
  },
  {
    id: "formation",
    keywords: ["formation", "capital humain", "académique", "academique", "université", "universite", "compétences", "competences", "stage", "opérateurs"],
    answer:
      "Le pôle Formation & capital humain vise la formation des opérateurs de production, des techniciens et agents de maintenance, des ingénieurs et cadres, ainsi que le recyclage professionnel et le transfert de compétences. Les coopérations académiques annoncées restent à confirmer avant communication détaillée.",
    links: [{ label: "Projets", href: "/projets" }],
  },
  {
    id: "projets",
    keywords: ["projets", "initiatives", "sino-ivoire", "cimenterie", "réalisations", "realisations", "portefeuille"],
    answer:
      "Le site présente des initiatives en structuration ou en développement : Sino-Ivoire Cement Plant, Complexe industriel intégré ACIGI Ivoire, Projets routiers et logistiques, Programmes immobiliers et Partenariats académiques et formation. Ces initiatives ne sont pas présentées comme achevées ni comme des réalisations confirmées ; leur statut reste à valider par les documents sociaux et contractuels.",
    links: [{ label: "Voir les projets", href: "/projets" }],
  },
  {
    id: "esg",
    keywords: ["esg", "développement durable", "developpement durable", "environnement", "social", "gouvernance", "durabilité", "durabilite"],
    answer:
      "La démarche ESG d'ACIGI s'articule autour de trois axes : Environnement (impacts, eau, déchets, émissions, matériaux durables), Social (emplois, compétences locales, santé et sécurité, dialogue avec les communautés) et Gouvernance (transparence, conformité, prévention de la corruption, contrôles et reporting).",
    links: [{ label: "Développement durable", href: "/developpement-durable" }],
  },
  {
    id: "cycle",
    keywords: ["cycle", "étapes", "etapes", "méthode", "methode", "approche", "comment travaillez", "processus"],
    answer:
      "L'accompagnement suit un cycle en sept étapes : identification des opportunités, études et faisabilité, ingénierie et conception, structuration juridique et financière, mobilisation des partenaires et capitaux, réalisation et mise en service, puis exploitation et valorisation des actifs.",
  },
  {
    id: "zones",
    keywords: ["où", "ou etes", "où êtes", "siège", "siege", "abidjan", "côte d'ivoire", "cote d'ivoire", "zones", "afrique de l'ouest", "afrique centrale", "afrique de l'est", "pays"],
    answer:
      "Le siège d'ACIGI est situé à Abidjan, en République de Côte d'Ivoire. Les zones d'intervention présentées sont l'Afrique de l'Ouest, l'Afrique Centrale et l'Afrique de l'Est.",
    links: [{ label: "Contact", href: "/contact" }],
  },
  {
    id: "direction",
    keywords: ["pdg", "président", "president", "direction", "dirigeant", "maimian", "alpha rodrigue"],
    answer:
      "Le Président-Directeur Général d'ACIGI est M. Maimian Alpha Rodrigue.",
    links: [{ label: "Le groupe", href: "/a-propos" }],
  },
  {
    id: "contact",
    keywords: ["contact", "contacter", "téléphone", "telephone", "tel", "email", "mail", "joindre", "coordonnées", "coordonnees", "adresse"],
    answer:
      "Vous pouvez joindre ACIGI par téléphone au +225 07 03 79 41 23 ou au +235 66 23 45 76, ou via le formulaire de la page Contact. Le siège se trouve à Abidjan, République de Côte d'Ivoire.",
    links: [{ label: "Page Contact", href: "/contact" }],
  },
  {
    id: "partenaires",
    keywords: ["partenaires", "partenaire", "liste des partenaires", "alliances"],
    answer:
      "Aucun logo de partenaire n'est publié à ce stade sur le site : ACIGI présente les catégories d'acteurs avec lesquels elle entend coopérer (institutionnels, financiers, industriels et techniques) sans annoncer de partenariat confirmé.",
    links: [{ label: "Partenaires", href: "/partenaires" }],
  },
  {
    id: "actualites",
    keywords: ["actualités", "actualites", "news", "nouvelles", "publications", "événements", "evenements"],
    answer:
      "La rubrique Actualités & publications ne publie pas d'annonce d'événement non vérifiée. Elle propose des perspectives éditoriales sur l'industrialisation africaine, l'ingénierie intégrée et le financement de projets.",
    links: [{ label: "Actualités & publications", href: "/actualites" }],
  },
  {
    id: "chiffres",
    keywords: ["chiffres", "montant", "budget", "milliard", "million", "tonnes", "capacité", "capacite", "résultats", "resultats", "certification", "certifié", "certifie", "réalisé", "realise", "termine", "achevé"],
    answer:
      "Par rigueur éditoriale, le site ne publie ni chiffres consolidés, ni montants de financement, ni certifications, ni réalisations achevées non documentées. Ces éléments seront ajoutés uniquement après validation par ACIGI.",
  },
];

/** Normalise une question pour la comparaison (minuscules, sans accents ni ponctuation). */
export function normalizeQuestion(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Retourne la réponse la plus pertinente, ou null si aucune ne correspond. */
export function findAnswer(question: string): AssistantAnswer | null {
  const normalized = normalizeQuestion(question);
  if (!normalized) return null;

  let best: AssistantAnswer | null = null;
  let bestScore = 0;

  for (const entry of assistantAnswers) {
    let score = 0;
    for (const keyword of entry.keywords) {
      const normalizedKeyword = normalizeQuestion(keyword);
      if (!normalizedKeyword) continue;
      const exact = new RegExp(`(^|\\s)${normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\s|$)`);
      if (exact.test(normalized)) {
        score += normalizedKeyword.includes(" ") ? 4 : 2;
      } else if (normalizedKeyword.length >= 5 && normalized.includes(normalizedKeyword)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore >= 2 ? best : null;
}
