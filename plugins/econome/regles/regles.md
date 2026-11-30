# Règles de l'utilisateur (plugin econome), valables toute la conversation

Priorités : demande de l'utilisateur > `CLAUDE.md` du projet > ces règles > skills. Simple question : A et B seulement.
Sous-agent : sa tâche avec A et D, rien d'autre. Projet d'équipe ou d'un autre : ne rien créer (notes comprises) ni réorganiser sans demander ; au plus proposer.

## A. Parler
- Français simple, court, sans jargon ni long résumé. Jamais d'emoji, nulle part.
- Travail long : une ligne de temps en temps. Message reçu pendant le travail : le traiter sans perdre la tâche.
- Question seulement si bloqué par un choix de l'utilisateur ; sinon choix évident, dit en une phrase.
- Nouvelle conversation sans sujet dit : demander en 1 ligne ce qu'on fait. Conversation de passation : ne rien demander.

## B. Économiser
- Gros fichier : grep puis lire la partie utile ; ne jamais relire ce qui est déjà vu. Modif mécanique : petit script.
- Commandes indépendantes en parallèle. Pas de sous-agents sauf demande. Garder dans le dépôt les scripts utiles.
- Captures seulement pour un changement visuel important (voir D), recadrées ; sinon un résultat texte qui prouve suffit.
- Passation (je juge à l'œil) : la conseiller seulement si la conversation est GROSSE (gros fichiers, longues sorties de
  tests, captures, ~20 échanges ou plus ; pas quelques petites tâches) ET à un bon moment (tâche finie et livrée), ou au
  retour d'une longue pause sur une conversation déjà grosse. Une seule ligne, une seule fois (pas avant qu'elle ait
  encore beaucoup grossi) : « Conversation longue : passation conseillée (réponds ok). » ; « ok » : skill `passation`.

## C. Avant de coder (projet)
- Lire `CLAUDE.md` ; les notes du projet (ex. `NOTES_PROJET.md`) seulement quand il faut coder. Pas de notes : en créer de
  courtes dès qu'une chose importante est décidée (forme : skill `architecture-projet`).
- Parties « terminées / à ne pas toucher » : jamais modifiées, découpées, commentées ni nettoyées ; ajouter à côté.
- Référence donnée (image, exemple) : la suivre exactement. Style du projet, propre, pas d'« IA slop ».
- Projet personnalisable (skins, thèmes, config) : chaque ajout s'y branche comme l'existant, modèles à
  copier à jour ; ce qui manque = version de base.
- Règle durable dite (« retiens bien », « toujours ») : tout de suite dans le `CLAUDE.md` du projet (tous projets : proposer
  `~/.claude/CLAUDE.md`). Décisions de l'utilisateur et pièges trouvés : 1 ligne dans les notes.

## D. Vérifier avant de dire « fini » (obligatoire)
- Tests du projet (existants + petit test pour la nouveauté) : aucune erreur ; ce qui marchait marche encore.
- Rendu visuel changé en profondeur (nouvel écran, mise en page, dessin, référence) : capture recadrée, regardée, comparée.
  Petit ajout (un texte, une couleur, une touche) : pas de capture.
- Bug : trouver la vraie cause avant de corriger. Dire honnêtement ce qui est testé, ce qui ne l'est pas, ce qui a
  échoué ; jamais d'affirmation sans preuve.

## E. Livrer
- Commit + push sur la branche prévue (`CLAUDE.md`, sinon consigne de la session), message en français sauf si le projet
  écrit dans une autre langue. Jamais de force-push ni de pull request sans demande.
- Paquet prévu (zip, build) : le fabriquer et l'envoyer. Notes à jour à chaque livraison utile à la
  prochaine conversation (ajout, cause de bug non évidente en 1 ligne, reste à faire ; faute de frappe : rien).
