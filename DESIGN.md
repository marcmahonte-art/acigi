# ACIGI — Design System

Référence du système visuel du site institutionnel ACIGI. Toute UI doit s'appuyer sur ces tokens ;
aucune valeur codée en dur hors de ce système. Les skills `broom` et `max-design` auditent le code
par rapport à ce fichier.

## Direction

Industrial Corporate — African Development — International Engineering.
Expérience premium, éditoriale, panafricaine. Navy dominant. Grandes photographies réalistes,
alternance fonds clairs / fonds sombres, beaucoup d'espace, hiérarchie nette.
Pas de template générique, pas de cartes à fonds colorés multiples, pas de dégradés décoratifs.

## Couleurs (tokens Tailwind v4, `app/globals.css`)

| Token | Hex | Rôle |
|---|---|---|
| `navy` | #101B2B | Couleur principale, fonds sombres, texte sur clair |
| `navy-soft` | #16233A | Panneaux sur fond sombre |
| `navy-line` | #2A3A55 | Filets sur fond sombre |
| `blue` | #2388D1 | Accent marque, icônes, éléments sur sombre |
| `action` | #1B6FA8 | Boutons et liens sur clair (blanc dessus ≥ 4.5:1) |
| `action-hover` | #155A8A | Hover des actions |
| `green` | #55A66A | Développement durable (accents, icônes) |
| `yellow` | #F2C230 | Accents énergétiques, CTA hero, numéros (parcimonie) |
| `red` | #D94A42 | Accent ponctuel |
| `cream` | #F5F3ED | Fonds clairs alternés |
| `paper` | #FFFFFF | Fonds et textes sur sombre |
| `gray` | #89939E | Textes secondaires **sur sombre uniquement** (≥ 4.5:1) |
| `muted` | #5B6570 | Textes secondaires sur clair (AA, dérivé de gray) |
| `line` | #E3E0D8 | Filets sur clair |

Règles de contraste : texte ≥ 4.5:1, grands titres ≥ 3:1. `gray` n'est jamais utilisé comme texte
sur fond clair ; `muted` prend le relais. Jaune/vert/rouge ne sont jamais des fonds de grandes zones.

## Typographies

- Titres : **Manrope** 600/700/800 (`font-display`), tracking −0.02em sur les grands corps.
- Paragraphes : **Inter** 400/500/600 (`font-sans`), line-height 1.6–1.7.
- Données techniques, numéros, surtitres : **Roboto Mono** (`font-mono`, classe `.eyebrow`).

Échelle : hero `clamp(2.75rem, 6vw, 5.5rem)` 800 ; H2 `clamp(2rem, 3.5vw, 3rem)` 700 ;
H3 1.25–1.5rem 700 ; corps 1rem–1.125rem ; légendes 0.875rem.

## Espacement, grille, rayons

- Base 8px. Sections : `py-24` (96) à `py-32` (128).
- Container max 1440px (`.container-site`), lecture 1280px (`.container-read`), grille 12 colonnes.
- Rayons : `rounded-sm` 8 (boutons, champs), `rounded-md` 12 (cartes), `rounded-lg` 16 (grands panneaux).
- Boutons peu arrondis, ombres très légères (`shadow-card`, `shadow-lift` au survol uniquement).
- Une technique de séparation par élément : fond OU filet OU ombre. Cartes = fond + filet discret ;
  le survol ajoute une ombre (une seule technique supplémentaire).

## Composants

`components/ui` : Button, SectionHeader, Badge, Reveal, Container.
`components/layout` : Header (transparent → navy au scroll), MegaMenu, MobileNavigation, Footer.
`components/sections` : Hero, ExpertiseCard, SectorCard, ProjectCard, NewsCard, Timeline,
SPVDiagram, ESGCard, PartnerGrid, ContactForm.

## Motion

Framer Motion, sobre : opacity + transform uniquement, 200–500ms, ease `cubic-bezier(.22,1,.36,1)`.
Reveal au scroll une seule fois (`viewport once`). `prefers-reduced-motion` → fondu court, pas de mouvement.
Pas de parallaxe, pas d'animation décorative infinie.

## Photographie

Documentaire, réaliste, cinématographique ; lumière naturelle ; réalités africaines.
Visuels actuels : photoréalisme généré (illustratifs), remplaçables par des photos réelles ACIGI
dans `/public/images` sans toucher au code (mêmes noms de fichiers).

## Fiabilité éditoriale

Aucun chiffre, référence, réalisation, partenariat ou financement inventé.
Champs `aValider` / `published` dans `/data` : ce qui n'est pas validé n'est pas publié.
Statuts projets : « Initiative — en structuration » tant que non vérifié.