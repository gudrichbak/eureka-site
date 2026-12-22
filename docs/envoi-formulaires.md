# Envoi des formulaires par e-mail et WhatsApp

## Ce qui se passe quand un visiteur envoie un formulaire

1. Le formulaire (devis sur l'accueil et les pages pôles, page Contact, page Store) part vers l'adresse `/api/formulaire` du site.
2. Un petit serveur Cloudflare (`src/worker.ts`) transforme la demande en e-mail et l'envoie à `contact@eureka-cg.com` (adresse définie dans `src/config.ts`).
3. Le visiteur voit « Merci, votre message est bien envoyé » et un bouton vert **Continuer sur WhatsApp**. Ce bouton ouvre WhatsApp vers le numéro d'Eureka avec sa demande déjà écrite.
4. Si l'envoi de l'e-mail échoue, le visiteur voit un message d'erreur et le même bouton WhatsApp : la demande n'est pas perdue.

L'e-mail reçu contient : le nom du formulaire (par exemple « Demande de devis - Films »), tous les champs remplis, la page d'origine et l'heure de Brazzaville. Si le visiteur a laissé un e-mail, il suffit de cliquer sur « Répondre » pour lui écrire.

Aucun mot de passe ni clé n'est dans le dépôt : l'envoi passe par la liaison `EMAIL` déclarée dans `wrangler.jsonc`.

## À faire une seule fois dans Cloudflare

### 1. Recevoir les e-mails sur contact@eureka-cg.com (Email Routing)

1. Tableau de bord Cloudflare, domaine **eureka-cg.com**, menu **Email**, puis **Email Routing**, puis **Commencer**.
2. Créer l'adresse personnalisée `contact@eureka-cg.com`, avec pour action « Envoyer vers » la boîte où vous lisez vos e-mails (par exemple une adresse Gmail).
3. Cloudflare envoie un e-mail de vérification à cette boîte : cliquer sur le lien. L'adresse apparaît alors comme **vérifiée** dans « Adresses de destination ».
4. Accepter l'ajout des enregistrements DNS proposés (MX et SPF).

### 2. Autoriser le site à envoyer des e-mails (Email Sending)

1. Menu **Compute**, puis **Email Service**, puis **Email Sending**, puis **Onboard Domain**, et choisir **eureka-cg.com**.
2. Accepter les enregistrements DNS proposés. Ils servent à prouver que les e-mails viennent bien de vous et à éviter les spams.
3. Attendre que le domaine soit indiqué comme prêt. L'expéditeur des formulaires est `formulaire@eureka-cg.com`.

### 3. Point important : l'offre gratuite

Avec l'offre gratuite de Workers, Cloudflare n'envoie qu'à des adresses **vérifiées** (étape 1.3), et ces envois sont gratuits.

Si l'e-mail n'arrive pas sur `contact@eureka-cg.com`, on indique au site d'écrire directement à la boîte vérifiée :

- Cloudflare, Workers, **eureka-site**, Paramètres, **Variables**.
- Ajouter la variable `DESTINATION` avec, pour valeur, l'adresse vérifiée.

Cette adresse reste chez Cloudflare et n'entre pas dans le dépôt.

## Vérifier que tout marche

1. Sur l'aperçu dev, remplir le formulaire de devis d'une page pôle et l'envoyer.
2. Vérifier que l'e-mail arrive, y compris dans les spams la première fois.
3. Cliquer sur **Continuer sur WhatsApp** : le message doit être prêt dans WhatsApp.

En cas de problème, les erreurs d'envoi apparaissent dans Cloudflare, Workers, **eureka-site**, onglet **Logs**.

## Protection contre les robots

- Le formulaire contient un champ invisible. Un robot le remplit, un visiteur non : dans ce cas, rien n'est envoyé.
- Le serveur refuse les envois qui ne viennent pas du site lui-même et les messages trop longs.
