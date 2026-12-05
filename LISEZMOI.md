# Site fitts.fr : page de téléchargement

Page statique, sans cookie ni traceur, sans ressource externe (police hébergée ici).
Hébergée gratuitement par GitHub Pages (dépôt public `tantangkk/fitts-site`), en https sur `www.fitts.fr`.
Les fichiers d'installation sont dans les Releases de ce dépôt, jamais dans ses fichiers.

Style « Verre » : panneaux dépolis posés sur des formes de couleur (menthe, ciel, lilas), encre #0D1321, bleu #1A5FE0, fond #EEF2F8.
Les couleurs des zones de la courbe sont celles de l'application : ne pas les changer.

## Contenu

- `index.html`, `style.css`, `site.js`, `favicon.svg`, `CNAME` (www.fitts.fr)
- `polices/` : Plus Jakarta Sans 5.3.0 (paquet @fontsource-variable, licence SIL OFL, `polices/OFL.txt`)

## À chaque nouvelle version

1. Créer une Release `vX.Y.Z` avec la .dmg et le .exe (`gh release create`).
2. Mettre à jour dans `index.html` : l'adresse des boutons (numéro de version), les tailles, les noms de fichiers dans « Installer Fitts » et les empreintes SHA-256.
3. `git commit` puis `git push` : la page se met à jour en une minute.

## Avant d'ouvrir la page au public

- Compléter les mentions légales (statut, adresse, contact) et les faire relire.
- Retirer `<meta name="robots" content="noindex">` pour apparaître dans les moteurs de recherche.
