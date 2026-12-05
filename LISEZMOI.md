# Site fitts.fr : page de téléchargement

Page statique, sans cookie ni traceur, sans ressource externe (police hébergée ici).
Hébergée gratuitement par GitHub Pages (dépôt public `tantangkk/fitts-site`), en https sur `www.fitts.fr`.
Les fichiers d'installation sont dans les Releases de ce dépôt, jamais dans ses fichiers.

## Contenu

- `index.html`, `style.css`, `site.js`, `favicon.svg`, `CNAME` (www.fitts.fr)
- `polices/` : Atkinson Hyperlegible Next (licence SIL OFL, `polices/OFL.txt`)

## À chaque nouvelle version

1. Créer une Release `vX.Y.Z` avec la .dmg et le .exe (`gh release create`).
2. Mettre à jour dans `index.html` : l'adresse des boutons (numéro de version), les tailles et les empreintes SHA-256.
3. `git commit` puis `git push` : la page se met à jour en une minute.

## Avant d'ouvrir la page au public

- Compléter les mentions légales (statut, adresse, contact) et les faire relire.
- Retirer `<meta name="robots" content="noindex">` pour apparaître dans les moteurs de recherche.
