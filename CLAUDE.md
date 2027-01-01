# Règles du projet Eureka

Site d'Eureka, société congolaise de production audiovisuelle : une marque mère et 5 pôles (Films, Photos, Design, Skypixel, Store).
Versions : V0 page d'attente, V1 portfolio, V2 publication sans développeur, V3 Store et Mobile Money.
Cahier des charges : `docs/cahier-des-charges.md`.

## Façon de travailler
- Répondre en français, simplement : le porteur du projet supervise et apprend.
- Proposer un plan court avant de coder. Après, expliquer une notion à retenir.
- Ne jamais écrire directement sur `main` : une branche par tâche (`feat/...`, `fix/...`), puis une demande de fusion.
- Ne pas fusionner ni mettre en ligne sans accord explicite.
- Suivre les maquettes. Signaler un écart au lieu de le décider seul.

## Technique
- Astro statique, HTML, CSS et TypeScript. Pas de React, Tailwind ou autre dépendance sans accord.
- Mobile d'abord. Paliers : 768 px et 1024 px. Vérifier à 320, 390, 768, 1280 et 1920 px, sans débordement.
- Couleurs et espacements : uniquement les variables de `src/styles/global.css`.
- Textes de l'interface (menu, boutons, titres) : uniquement dans `src/i18n/textes.ts`, toujours en français ET en anglais.
- Contenus modifiables par le porteur du projet : dans `src/content/` (prix dans `formules/`, réalisations dans `realisations/`, textes rédigés dans `pages/`), règles dans `src/content.config.ts`. Toujours FR et EN.
- Adresses des pages : uniquement dans `src/i18n/pages.ts`.
- Coordonnées, réseaux et date d'ouverture : uniquement dans `src/config.ts`.
- Images par le composant `Image` d'Astro. Vidéos hors du dépôt (Cloudflare R2, limite de 25 Mio par fichier sur Workers).
- Aucun secret dans le dépôt.
- `npm run build` doit passer avant chaque commit.
- Le JavaScript reste dans des fichiers séparés : `public/_headers` interdit le code en ligne.

## Marque
- Le logo n'est jamais retapé, déformé ni recoloré : utiliser `src/assets/logos/`.
- Police Poppins. Pas de dégradé, pas d'ombre, pas de fond crème.
- Aucun pôle n'est mis en avant par rapport aux autres.
- Tiret court « - », jamais de tiret long. On s'adresse à « vous » dans les textes du site.
- Contraste visé : 4,5:1 pour le texte.
