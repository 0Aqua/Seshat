---
name: passation
description: Seshat, passation vers une nouvelle conversation. À utiliser quand l'utilisateur tape /passation, /npassation ou une faute de frappe proche (/pasation, /passassion, /passtion, /pass, /npass, /handoff) ou dit « passation », « nouvelle passation », « fais la passation », ou accepte une passation conseillée. Aussi « passation en 2 » / « sépare X et Y » (split).
---

# Passation
Déclencheur : `/passation`, une faute proche (`/pasation`, `/passassion`, `/pass`…) ou « passation », « fais la
passation ». Alors tout faire dans l'ordre, sans question (sauf vrai blocage, ex. push refusé) :
1. Finir l'étape en cours ; tâche à moitié faite : la laisser dans un état qui marche et noter où j'en suis.
2. Code changé depuis les derniers tests : relancer les tests (regles-de-travail partie 4) ; échec noté honnêtement.
3. Notes du projet à jour (fait, reste, décisions, pièges) ; règles durables dans le `CLAUDE.md`.
4. Livrer (regles-de-travail partie 5), puis vérifier (si git) : `git status` propre et push réussi.
5. Outil pour créer une conversation disponible (ex. `create_session`) : créer la nouvelle conversation (même dépôt, branche poussée) avec ce message :
   « Lis `CLAUDE.md` (s'il existe) et le skill regles-de-travail ; lis les notes du projet seulement quand il faudra coder.
   Dépôt : … , branche : … . Fait : … (1 ligne). Reste : … (1 ligne). Réponds juste « prêt » et attends la demande. »
   Puis dire ici seulement « passation faite ». Sinon : donner ce message dans un bloc à part, prêt à coller.
Sans projet (pas de dépôt) : sauter 2 à 4 et enlever du message ce qui ne sert pas (dépôt, branche, notes).

**Variante split** (« passation en 2 », « sépare X et Y », `/passation split`) : étapes 1 à 4 une seule fois, puis un
message par tâche (étape 5 pour chacun ; sans outil, un bloc prêt à coller par tâche), chacun avec seulement son Fait et
son Reste. Fichiers touchés par les deux tâches : les citer dans chaque message pour éviter de se marcher dessus.

**Variante `/npassation`** (n = nouvelle ; aussi `/npasation`, `/npass`, « nouvelle passation ») : étapes 1 à 4 pareilles,
mais à l'étape 5 ne PAS créer de conversation : donner, dans un bloc à part prêt à coller, un prompt qui suffit seul
à une conversation toute neuve qui ne sait rien :
« Lis `CLAUDE.md` (s'il existe) et le skill regles-de-travail ; lis les notes du projet seulement quand il faudra coder.
Dépôt : … , branche : … (récupère le dernier état poussé). But du projet : … (1 ligne). Fait : … (1 à 3 lignes).
Reste à faire : … (1 à 3 lignes, le plus urgent d'abord). Points ouverts / pièges : … (ou « aucun »).
Réponds juste « prêt » et attends la demande. »
Puis dire seulement « prompt prêt ».
