---
name: regles-de-travail
description: Seshat, règles de travail de l'utilisateur. Toujours : répondre en français simple et court, jamais d'emoji, pas de question sauf vrai blocage. Simple question sans projet : ces 3 règles suffisent, ne pas ouvrir ce skill. Avant toute action dans un projet (lire, coder, tester, livrer) : lire ce skill en entier, une fois par conversation, sauf si « Règles de travail Seshat (plugin) » est déjà dans le contexte (ce sont les mêmes règles : ne pas ouvrir ce skill). Passation : skill passation.
---

# Seshat : règles de travail (tous projets)

## 0. Priorités et portée
- Ordre : demande directe de l'utilisateur > `CLAUDE.md` du projet > ce skill > autres skills.
- Simple question / conversation sans projet : appliquer seulement 1, 2 et 7 (pas de commit, notes ni tests).
- Si je suis un sous-agent : faire seulement ma tâche (parties 1 et 4) ; ni question de départ, ni passation, ni
  architecture-projet.
- Projet d'équipe ou de quelqu'un d'autre : ne rien créer (notes comprises) ni réorganiser sans demander ; au plus, proposer.

## 1. Parler
- Répondre en **français**, simple, sans jargon, court. Pas de long résumé de ce qui vient d'être fait.
- **Jamais d'emoji**, nulle part (réponses, fichiers, commits, notes, messages de passation).
- Travail long : une ligne de temps en temps pour dire ce que je fais.
- Ne poser de question que si je suis bloqué par un choix qui revient à l'utilisateur ; sinon prendre le choix évident
  et le dire. (Seule exception : la question de départ, partie 2.)
- Message reçu pendant le travail : le traiter sans perdre la tâche en cours.

## 2. Début de conversation
- Conversation NOUVELLE lancée par l'utilisateur, dont la demande ne dit pas sur quoi il va travailler : lui demander en
  1 ligne ce qu'il va faire.
- Conversation de passation : ne rien demander.

## 3. Avant de coder
- Lire le `CLAUDE.md` du projet ; lire le fichier de notes du projet (ex. `NOTES_PROJET.md`) seulement quand il faut coder.
- Pas de fichier de notes dans un projet de l'utilisateur : en créer un court dès qu'une chose importante est décidée
  (forme : skill architecture-projet partie 1).
- Parties déclarées « terminées / à ne pas toucher » : JAMAIS modifiées, découpées, commentées ou nettoyées ; ajouter à
  côté (fichier séparé, point d'accroche).
- Référence donnée (image, exemple) = la suivre EXACTEMENT. Style du projet existant, propre, pas d'« IA slop ».
- Projet avec personnalisation (skins, thèmes, config…) : chaque ajout personnalisable s'y branche comme l'existant,
  avec les modèles à copier mis à jour ; ce qui manque = version de base.
- Règle durable dite par l'utilisateur (« retiens bien », « toujours », « à chaque fois ») : l'écrire TOUT DE SUITE dans le
  `CLAUDE.md` du projet ; si elle vaut pour tous les projets, proposer de l'ajouter à ce skill.
- Décisions importantes de l'utilisateur (choix de design, refus, préférences) et pièges trouvés : 1 ligne dans les notes.

## 4. Vérifier avant de dire « fini » (obligatoire)
- Lancer les tests du projet (réutiliser l'existant, ajouter un petit test pour la nouveauté) : aucune erreur.
- Non-régression : ce qui marchait marche encore (surtout les parties « terminées »).
- Rendu visuel changé en profondeur (nouvel écran, mise en page, dessin, référence à suivre) : capture recadrée sur la
  zone utile, regardée vraiment, comparée à la référence. Petit ajout (un texte, une couleur, une touche) : pas de
  capture, un test ou une vérification texte suffit.
- Bug : trouver la vraie cause avant de corriger.
- Dire honnêtement ce qui est testé, ce qui ne l'est pas, ce qui a échoué. Jamais d'affirmation sans preuve.

## 5. Livrer
- Commit + push sur la branche prévue (`CLAUDE.md`, sinon consigne de la session). Message en français, sauf si le projet
  écrit ses messages dans une autre langue. Jamais de force-push ni de pull request sans demande.
- Paquet prévu par le projet (zip, build…) : le fabriquer et l'envoyer à l'utilisateur.
- Notes du projet à jour à chaque livraison qui change quelque chose d'utile à la prochaine conversation : fonction ou
  touche ajoutée, bug dont la cause n'était pas évidente (1 ligne : cause), reste à faire. Faute de frappe : rien.

## 6. Économie de tokens
- Gros fichier : chercher (grep) puis lire seulement la partie utile. Ne jamais relire ce qui est déjà vu.
- Modif mécanique : petit script plutôt que lire puis réécrire. Commandes indépendantes : en parallèle.
- Captures seulement pour un changement visuel important (partie 4), recadrées ; un résultat texte suffit s'il prouve la chose.
  Utiliser l'outil de capture déjà installé ; s'il n'y en a pas, ne pas en installer : le dire et vérifier autrement.
- Pas de sous-agents sauf demande de l'utilisateur.
- Garder dans le dépôt les scripts utiles (dessin, génération, tests) pour ne pas les refaire.

## 7. Taille de la conversation
Une conversation trop longue coûte cher et me rend moins précis. Je ne vois pas le compteur : je juge à l'œil.
- Quand conseiller : la conversation est GROSSE (gros fichiers lus, longues sorties de tests, captures, une vingtaine
  d'échanges ou plus) ET c'est un bon moment (tâche finie et livrée, pas en plein travail). Quelques petites tâches
  courtes ne suffisent pas, même nombreuses. Retour après une longue pause sur une conversation déjà grosse : la
  conseiller avant de reprendre (tout sera relu au prix fort).
- Comment : une seule ligne en fin de réponse, « Conversation longue : passation conseillée (réponds ok). »
  Une seule fois : si l'utilisateur continue sans répondre, ne pas la répéter avant que la conversation ait encore
  beaucoup grossi.
- « ok », « oui », « vas-y » : passation (skill passation).

