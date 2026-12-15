# Site Eureka

Site d'Eureka (eureka-cg.com), construit avec [Astro](https://astro.build) et hébergé chez Cloudflare.
Version actuelle : **V0, page « Bientôt disponible »**, en français (`/`) et en anglais (`/en/`).

## Lancer le site sur ton PC

Il faut [Node.js](https://nodejs.org) 22.22 ou plus, et [Git](https://git-scm.com/download/win).

```
npm install      # une seule fois : télécharge les outils
npm run dev      # ouvre le site sur http://localhost:4321
```

Le site se recharge tout seul à chaque fichier enregistré. `Ctrl + C` pour arrêter.

## Où changer quoi

| Je veux changer | Fichier |
| --- | --- |
| Un numéro, l'e-mail, un réseau social, la date d'ouverture | `src/config.ts` |
| Un texte, en français ou en anglais | `src/i18n/textes.ts` |
| Une couleur, un espacement | `src/styles/global.css` |
| Une photo de fond (facultatif) | `src/assets/fond/fond.jpg` |
| Le compte à rebours | `src/components/CompteARebours.astro` |
| La mise en page | `src/components/Bientot.astro` |

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Travailler en local |
| `npm run build` | Vérifier le code et fabriquer le site dans `dist/` |
| `npm run preview` | Regarder le site fabriqué, comme en ligne |
| `npm run deploy` | Mettre en ligne à la main (en temps normal, GitHub s'en charge) |

## Mise en ligne automatique

1. Sur GitHub, créer un dépôt **privé** et **vide** nommé `eureka-site`, puis y envoyer le code :
   ```
   git remote add origin https://github.com/TON-COMPTE/eureka-site.git
   git push -u origin main
   ```
2. Sur Cloudflare, créer une application **Workers** à partir de ce dépôt GitHub.
   - Commande de construction : `npm run build`
   - Commande de déploiement : `npx wrangler deploy`
3. Le site est en ligne sur une adresse provisoire en `workers.dev`.
4. Quand eureka-cg.com est acheté, l'ajouter comme domaine personnalisé du projet.

## Avant d'annoncer l'adresse

- [ ] Date d'ouverture à jour (1er janvier 2027 à 9 h pour l'instant)
- [x] Numéro WhatsApp confirmé
- [ ] contact@eureka-cg.com créé et testé (il n'existe pas tant que le domaine n'est pas réservé)
- [ ] Liens des réseaux ajoutés dans `src/config.ts`
- [ ] Lien testé dans une conversation WhatsApp (image de partage)
