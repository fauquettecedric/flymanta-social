# Reels spéciaux

- `2026-12-couple/` : Léa & Tom essaient d'organiser leurs vacances à deux (30 s, musique abydos indie rock à partir de 0:29 pour finir sur la fin du morceau ; son étouffé pendant « Jour 19 » puis retour plein pot sur « Et puis Léa a ouvert Flymanta »). Pensé pour la publicité payante.
- `2026-12-noel/` : le Père Noël prépare sa tournée (38 s, musique tunetank christmas à partir de 0:02,9). Illustrations maison dans `ill.js` (Père Noël, renne, lutin, icônes), réutilisables.

Rendu : `node reels/render.mjs reels/<dossier> stills 1,5,9` pour des images clés, `node reels/render.mjs reels/<dossier> video <durée> <scènes>` pour la vidéo muette, puis ajout du son avec ffmpeg (voir l'historique git).
