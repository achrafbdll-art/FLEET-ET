# Efficient Technology (et.ma) - Instructions de Refonte Premium

Ce projet est la refonte ultra-sophistiquée, moderne et performante du site marocain **et.ma** (Efficient Technology), leader de la télématique de précision et de la gestion de flotte depuis 2007.

## 🎨 Ligne Artistique & Identité Visuelle

- **Mood** : Luxe discret, minimaliste, d'inspiration horlogère et de finance d'élite.
- **Palette de Couleurs** :
  - Beige/Crème Lumineux (`#FAF8F5`) en arrière-plan principal pour un confort visuel d'exception.
  - Vert Forêt Royal / Noir Ébène (`#10241C`) pour les structures, en-têtes et boutons primaires.
  - Or Brossé / Sable de Bronze (`#C5A880`) pour les accents subtils, icônes et étiquettes de prestige.
- **Typographie** :
  - **Titres** : Serif audacieux et élégant (*Playfair Display*) pour asseoir le prestige de l'institution historique.
  - **Corps de texte & UI** : Sans-serif précis, fluide et moderne (*Inter*) pour une lisibilité clinique et épurée.

## 📂 Organisation des Fichiers

- `/src/types.ts` : Déclaration exhaustive des interfaces de données (Services, Solutions, Secteurs, etc.).
- `/src/data.ts` : Banque de données contenant 100% du contenu textuel d'origine extrait de `et.ma`.
- `/src/components/` : Composants isolés par domaines de responsabilité :
  - `Navbar` : Navigation adaptative et interactive avec scroll-spy en temps réel.
  - `Hero` : En-tête de prestige avec données de performance marocaines clés.
  - `Services` : Grille d'ingénierie interactive avec cartes dépliables pour préserver tout le contenu textuel.
  - `Solutions` : Comparatif des offres Fleet'Start, Fleet'Track et Fleet'Pro avec gestion intelligente du ciblage de devis.
  - `Sectors` : Navigation latérale de type bento pour explorer les cas sectoriels.
  - `About` : Chronologie historique (2007-2026) et partenariat avec le Royal Automobile Club Marocain (RACM) depuis 1958.
  - `Testimonials` : Carrousel d'avis clients de directeurs logistiques et techniques au Maroc.
  - `QuoteRequest` : Formulaire premium d'étude et de devis technique gratuit (conformité CNIL / Loi 09-08).
  - `Footer` : Informations de contact complètes et liens sociaux d'origine.

## 🚀 Optimisations Techniques

1. **SEO Sémantique & Structuration** : Balises HTML5 pures (`<header>`, `<main>`, `<section>`, `<footer>`).
2. **Schema.org** : Injection automatisée de micro-données structurées JSON-LD (`LocalBusiness`) dans l'en-tête pour indexation Google de haute précision.
3. **Animations Fluides** : Utilisation exclusive de `motion/react` pour l'interactivité, transitions de pages et expansion des modules.
