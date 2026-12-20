# Flymanta – visuels réseaux sociaux

Visuels publics des posts Flymanta (Instagram, LinkedIn). Ce dépôt sert d'hébergement pour Metricool.

- `semaines/AAAA-MM-JJ/` : visuels de la semaine (date du lundi).
- `profil/` : photo de profil Instagram, logo et bannière LinkedIn.
- `templates/` : modèles HTML aux couleurs Flymanta et script de rendu (`node templates/render.mjs <html> <sortie>`).
- `templates/carte-code/carte-code.html` : carte de code LinkedIn « Sous le capot » (1080 × 1350) : titre de l'épisode, extrait de 15 lignes maximum avec mots en orange (`<o>`) et commentaires (`<c>`), flymanta.com en bas. Exemple : `semaines/2026-12-14/linkedin.html`.

- `semaines/2026-12-21/visuels.html` : gabarit « bulles de dialogue » (classes `.bub.l` / `.bub.r`, `.who`, `.when`, `.mid`) pour le format « Les phrases qu'on entend » ; le même fichier contient un carrousel « idées d'itinéraires » (`.big`, `.meta`, `.li`, `.why`).

- `semaines/2026-12-21/voyageurs.html` : gabarit « cartes de personnages » (types de voyageurs, couples, amis…) : emoji, nom, 3 traits, phrase culte, rareté.
- `semaines/2026-12-21/2027.html` : gabarit « cartes postales illustrées » : un paysage SVG dessiné par type (`data-scene` : aurora, city, island, village, mountains, road, fjord, eclipse, coast, hills, desert, medina) et un dégradé de ciel (`data-sky`), mois ou titre en grand, timbre, badge.
- `semaines/2026-12-21/reel-napoleon/` : Reel carte verticale d'une route (bandeau qui change à chaque étape, caméra qui suit) ; `reel-pov/` : Reel POV en bulles avec neige. Chaque dossier a son `render.mjs <durée>`.

Charte : fond #071A21, crème #F3EEE4, orange #FF9466, vagues #0F3A47 / #0B2C36. Titres Space Grotesk 600, texte Inter. Format Instagram 1080 × 1350.

## Reels (1080 × 1920, 30 i/s)
- `templates/reel-itineraire/reel.html` : carte stylisée où le trajet se dessine étape par étape.
- `templates/reel-demo-site/reel.html` : démo du site dans un téléphone (écrans dans `screens/`).
- Chaque page expose `render(t)` ; `templates/render-reel.mjs` capture les images et les encode avec ffmpeg (polices et logo à copier à côté du HTML depuis `templates/`).
