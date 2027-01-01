# Envoi des formulaires par e-mail et WhatsApp

## Ce qui se passe quand un visiteur envoie un formulaire

1. Le formulaire (devis sur l'accueil et les pages pôles, page Contact, page Store) part vers l'adresse `/api/formulaire` du site.
2. Un petit serveur Cloudflare (`src/worker.ts`) transforme la demande en e-mail et l'envoie à `contact@eureka-cg.com` (adresse définie dans `src/config.ts`).
3. Une fenêtre de confirmation s'ouvre : « Demande bien reçue », avec un bouton vert **Continuer sur WhatsApp**. Ce bouton ouvre WhatsApp vers le numéro d'Eureka avec sa demande déjà écrite.
4. Si l'envoi de l'e-mail échoue, la fenêtre l'indique et propose le même bouton WhatsApp : la demande n'est pas perdue.

L'e-mail reçu contient : le nom du formulaire (par exemple « Demande de devis - Films »), tous les champs remplis, la page d'origine et l'heure de Brazzaville. Si le visiteur a laissé un e-mail, il suffit de cliquer sur « Répondre » pour lui écrire.

Aucun mot de passe ni clé n'est dans le dépôt : l'envoi passe par la liaison `EMAIL` déclarée dans `wrangler.jsonc`.

## À faire une seule fois dans Cloudflare

Les e-mails d'eureka-cg.com sont reçus par **Private Email** (Namecheap) : enregistrements MX `mx1/mx2.privateemail.com`.
**Ne pas activer Email Routing** : il remplacerait ces enregistrements et les boîtes Private Email ne recevraient plus rien.
Le site a seulement besoin d'**envoyer** vers contact@eureka-cg.com ; Private Email continue de recevoir comme avant.

### 1. Vérifier l'adresse qui reçoit les formulaires

Avec l'offre gratuite de Workers, Cloudflare n'envoie qu'à des adresses **vérifiées** (ces envois sont gratuits).

1. Menu **Email**, puis **Email Routing**, bouton **Destination addresses** (en haut à droite), sans cliquer sur « Onboard Domain ».
2. Ajouter `contact@eureka-cg.com`.
3. Ouvrir la boîte contact@eureka-cg.com dans Private Email et cliquer sur le lien de vérification envoyé par Cloudflare.
4. L'adresse doit apparaître comme **Verified**.

### 2. Autoriser le site à envoyer des e-mails (Email Sending)

1. Menu **Compute**, puis **Email Service**, puis **Email Sending**, puis **Onboard Domain**, et choisir **eureka-cg.com**.
2. Relire les enregistrements DNS proposés avant de valider : ils doivent concerner le sous-domaine `cf-bounce` (et un enregistrement DMARC), **jamais** les MX de `eureka-cg.com` lui-même.
3. Attendre que le domaine soit indiqué comme prêt. L'expéditeur des formulaires est `formulaire@eureka-cg.com`.

### 3. Si l'adresse de réception change

Pour envoyer les formulaires vers une autre boîte vérifiée : Cloudflare, Workers, **eureka-site**, Paramètres, **Variables**, ajouter la variable `DESTINATION` avec cette adresse.
Elle reste chez Cloudflare et n'entre pas dans le dépôt.

## Vérifier que tout marche

1. Sur l'aperçu dev, remplir le formulaire de devis d'une page pôle et l'envoyer.
2. Vérifier que l'e-mail arrive, y compris dans les spams la première fois.
3. Cliquer sur **Continuer sur WhatsApp** : le message doit être prêt dans WhatsApp.

En cas de problème, les erreurs d'envoi apparaissent dans Cloudflare, Workers, **eureka-site**, onglet **Logs**.

## Protection contre les robots

- Le formulaire contient un champ invisible. Un robot le remplit, un visiteur non : dans ce cas, rien n'est envoyé.
- Le serveur refuse les envois qui ne viennent pas du site lui-même et les messages trop longs.
