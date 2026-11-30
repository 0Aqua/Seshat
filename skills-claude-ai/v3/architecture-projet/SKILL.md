---
name: architecture-projet
description: Seshat, comment organiser les fichiers d'un projet de code (jeu, site, outil) pour qu'il soit clair à relire et coûte le moins de tokens possible à chaque nouvelle conversation. À lire seulement quand on crée un nouveau projet de code, quand l'utilisateur demande de ranger, structurer ou réorganiser un projet, ou quand il demande comment organiser un projet pour économiser des tokens. Ne remplace pas le skill regles-de-travail (qui reste à lire en début de conversation).
---

# Architecture de projet (projets de code)

But : chaque conversation repart de zéro. Elle doit trouver ce qu'il faut en lisant le MOINS possible.
Règle d'or : **une information à un seul endroit, et on sait où sans chercher.**

## 0. Priorités et limites (à respecter avant tout)
- Priorités, sous-agents, projets d'équipe, parties « terminées » : voir regles-de-travail parties 0 et 3
  (elles gagnent toujours sur ce skill).
- Ce skill dit QUOI viser. Il ne force rien : sur un projet existant, rien n'est déplacé, découpé, renommé ou
  supprimé sans l'accord de l'utilisateur (voir partie 7).
- Les noms et dossiers qui existent déjà dans le projet sont GARDÉS (ex. `atelier/NOTES_PROJET.md`, `atelier/tests/`).
  Les noms ci-dessous servent seulement pour un projet nouveau ou un élément qui n'existe pas encore.

## 1. Fichiers de base (à la racine)
- `CLAUDE.md` : court (viser moins de 60 lignes) : but du projet en 2 lignes, règles absolues, où est quoi,
  commande de test, façon de livrer.
  Une règle de l'utilisateur n'est JAMAIS supprimée. Pour raccourcir, on peut seulement déplacer un détail vers les
  notes, avec l'accord de l'utilisateur.
- Fichier de notes (`NOTES_PROJET.md` si aucun n'existe). Sections, dans cet ordre :
  1. **État** : ce qui marche, ce qui reste (quelques lignes).
  2. **Carte du code** : une ligne par fichier : `chemin` : rôle ; fonctions ou parties clés.
  3. **Décisions** : choix de l'utilisateur à respecter (1 ligne chacun).
  4. **Pièges** : ce qui a déjà cassé et pourquoi.
  Ces sections sont celles que la passation (skill passation) met à jour.
  Fichier de notes déjà existant : il garde sa forme ; ajouter une section manquante (ex. carte du code)
  seulement si l'utilisateur accepte.
- Pas de doublon : une info dans `CLAUDE.md` n'est pas répétée dans les notes, et l'inverse.

## 2. Dossiers (projet nouveau)
Ranger par rôle, noms simples et stables :
- code (ex. `src/`, ou le dossier du jeu), découpé par thème ;
- `tests/` : les tests et leur script de lancement ;
- `scripts/` : outils gardés pour ne pas les refaire (dessin, génération, conversion, zip…) ;
- `references/` : images ou exemples donnés par l'utilisateur (à suivre exactement) ;
- `archives/` : anciennes notes et vieux fichiers (jamais lu sauf besoin) ;
- sorties de tests et captures temporaires : dossier ignoré par git (`.gitignore`).
  Ne jamais retirer de git un fichier déjà suivi sans demander.

## 3. Taille et découpage des fichiers
- Un fichier = un thème (dessin, logique, sons, menus, données…).
- Viser moins de 400 lignes (environ 20 Ko) par fichier de code.
- Fichier existant plus gros : PROPOSER le découpage en 1 ligne ; le faire seulement si l'utilisateur accepte,
  de préférence dans une conversation dédiée. Jamais au milieu d'une autre tâche.
- Nouvelle partie (mode, page, niveau) : un nouveau fichier ; s'il existe un modèle (`_modele.*`), le copier.
- Données (réglages, textes, listes, niveaux) séparées du code quand c'est simple à faire.

## 4. Lisible sans tout lire (pour le code qu'on écrit ou modifie)
- En haut des fichiers de code qu'on crée : 2 ou 3 lignes de commentaire : rôle du fichier.
  (Pas dans les fichiers qui n'acceptent pas les commentaires, comme JSON ou images.)
- Repères de section faciles à chercher, dans le style déjà utilisé par le projet (sinon `// === [nom] ===`).
- Noms clairs et uniques pour qu'une recherche (grep) tombe juste (`dessinerFurso` plutôt que `draw2`).
- Code mort : le supprimer seulement si une recherche prouve qu'il n'est utilisé nulle part, et seulement dans un
  fichier sur lequel on travaille déjà. En cas de doute, le laisser.
- Points d'accroche entre parties marqués d'un mot fixe (ex. `[modes de jeu]`) et listés dans la carte du code.

## 5. Tests économes
- Une seule commande pour tout tester, écrite dans `CLAUDE.md`.
- Sortie courte : « OK » ou la liste des erreurs. Pour raccourcir un test existant, ajouter un mode court ;
  ne jamais retirer une vérification.
- Un test de non-régression pour chaque partie « terminée ».

## 6. Entretien (à chaque livraison)
- Fichier créé, déplacé ou découpé : mettre à jour la carte du code (si le projet en a une).
- Notes très longues (plus d'environ 200 lignes) : DÉPLACER l'ancien historique (jamais les décisions ni les pièges
  encore utiles) vers le dossier d'archives du projet (`archives/` s'il n'en a pas). Rien n'est supprimé.
  Le faire seulement si l'utilisateur accepte.

## 7. Déplacer, renommer ou découper sans rien casser
Seulement avec l'accord de l'utilisateur, puis dans cet ordre :
1. Ne JAMAIS renommer un fichier reconnu par son nom par le programme ou par l'utilisateur (skins, images, sons,
   fichiers attendus dans un zip, liens publics…).
2. Chercher TOUTES les références au fichier (HTML, code, tests, scripts de zip ou de build, docs, `CLAUDE.md`, notes).
3. Déplacer avec `git mv` (garde l'historique), mettre à jour chaque référence.
4. Lancer tous les tests + non-régression ; résultat identique à avant, sinon annuler.
5. Mettre à jour la carte du code ; un commit séparé par réorganisation, message clair.

## 8. Appliquer
- **Nouveau projet de code** : mettre en place parties 1, 2 et 5 dès le début.
- **Projet existant** : proposer en 1 à 3 lignes les changements les plus rentables (en général : carte du code,
  tests courts), faire seulement ce que l'utilisateur accepte, en suivant la partie 7.
