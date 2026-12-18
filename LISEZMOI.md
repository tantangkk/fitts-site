# Site fitts.fr : page de téléchargement

Page statique, sans cookie ni traceur, sans ressource externe (police hébergée ici).
Hébergée gratuitement par GitHub Pages (dépôt public `tantangkk/fitts-site`), en https sur `www.fitts.fr`.
Les fichiers d'installation sont dans les Releases de ce dépôt, jamais dans ses fichiers.

Style « Verre » : panneaux dépolis posés sur des formes de couleur (menthe, ciel, lilas), encre #0D1321, bleu #1A5FE0, fond #EEF2F8.
Les couleurs des zones de la courbe sont celles de l'application : ne pas les changer.

## Contenu

- `index.html`, `style.css`, `site.js`, `CNAME` (www.fitts.fr)
- Logo « La lettre et la cible » (choisi par Tanguy le 18/12/2026, dessin de Claude (chat) pour Fitts) : `fitts-logo.svg` (en-tête et pied), `fitts-icone-claire.svg`, `site-favicon-32.png`, `site-favicon-192.png` (icône de l'onglet), `site-apple-touch-icon-180.png` (écran d'accueil d'un iPhone ou d'un iPad). Couleurs fixes, ne pas modifier.
- `polices/` : Plus Jakarta Sans 5.3.0 (paquet @fontsource-variable, licence SIL OFL, `polices/OFL.txt`)

## À chaque nouvelle version

1. Créer une Release `vX.Y.Z` avec la .dmg et le .exe (`gh release create`).
2. Mettre à jour dans `index.html` : l'adresse des boutons (numéro de version), les tailles, les noms de fichiers dans « Installer Fitts » et les empreintes SHA-256.
3. `git commit` puis `git push` : la page se met à jour en une minute.

## Avant d'ouvrir la page au public

- Compléter les mentions légales (statut, adresse, contact) et les faire relire.
- Retirer `<meta name="robots" content="noindex">` pour apparaître dans les moteurs de recherche.
