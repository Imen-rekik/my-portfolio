# Guide des visuels

N'ajoutez ici que des images que vous êtes autorisée à publier. Ne placez pas de CV, de dossier professionnel ou d'autre document privé dans `public/` : les fichiers de ce dossier sont accessibles au site et peuvent être inclus dans le déploiement.

## Dossiers prévus

- `public/images/profile/` — portrait de profil.
- `public/images/projects/` — captures ou visuels des projets.
- `public/images/activities/` — photos d'activités ou d'événements.
- `public/images/certifications/` — images ou captures des certificats.
- `public/images/placeholders/` — visuels provisoires explicitement identifiés.

## Visuels à fournir

1. **Portrait** : ajoutez une image recadrée en portrait dans `public/images/profile/`. Le site affiche actuellement `public/images/placeholders/portrait.svg`; après ajout, remplacez ce chemin dans `src/components/About.tsx`.
2. **Projets** : les visuels ajoutés sont `public/images/projects/energy-anomaly-detection.webp.png`, `public/images/projects/mentalbloom.webp.png` et `public/images/projects/vision.webp.png`. Leurs chemins et textes alternatifs sont renseignés dans `src/data/portfolio.ts`; les cartes n'affichent une image que si un chemin existe.
3. **Activités** : les photos actuelles se trouvent dans `public/images/activities/` et leurs chemins et textes alternatifs sont renseignés dans `activityGallery` de `src/data/portfolio.ts`. Pour en ajouter, placez uniquement des photos que vous voulez rendre publiques dans ce dossier, puis ajoutez leur chemin et un texte alternatif descriptif à la galerie.
4. **Certifications** : les images actuelles sont `public/images/certifications/supervised-learning-scikit-learn.png`, `public/images/certifications/building-llm-applications-prompt-engineering.png`, `public/images/certifications/geekshack-5-certificate.png`, `public/images/certifications/nerdata-club-certificate.png`, `public/images/certifications/hackathon-organization-appreciation.png` et `public/images/certifications/inspiring-genius-organization-certificate.png`. Pour une autre certification, placez l'image dans ce dossier puis renseignez son chemin dans la propriété `image` de `src/data/portfolio.ts`.
5. **Image de partage** : une image Open Graph pourra être ajoutée plus tard, après validation de son contenu et de ses droits.

## Recommandations

- Préférez WebP ou AVIF, avec des dimensions adaptées à l'affichage.
- Donnez aux fichiers des noms descriptifs, sans données personnelles non nécessaires.
- Ajoutez un texte alternatif décrivant l'image, sans supposer qui apparaît dessus.
- N'incluez aucune photo, identité ou document provenant d'un portfolio de référence.
