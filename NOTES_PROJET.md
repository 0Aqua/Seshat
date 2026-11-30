# Notes du projet Seshat (ex-econome)

## État
- PROCHAINE ÉTAPE (décidée) : tout passer en anglais sans rien perdre. Règle de langue -> « reply in the user's language »
  (l'utilisateur écrit en français). Noms : regles-de-travail -> work-rules, passation -> handoff, architecture-projet ->
  project-structure ; garder « passation », /passation, /npassation comme déclencheurs. En anglais : README, docs/RAPPORT
  (+ PDF), graphiques (banc/rapport.py), plugin (regles.md, commandes, skills, manifestes), skills-claude-ai (nouvelle v4).
  En-tête du hook et description du skill de règles à garder identiques (le skill reste fermé si le plugin est là).
  Le code interne du banc reste en français. Puis refaire une série courte --rep 1 (sans,v4,plugB, ~30 conv., demander
  avant) et comparer à serie-finale ; publier les chiffres ; donner les zip v4 (l'utilisateur supprime les anciens skills).
- Utilisateur : laptop et fixe via navigateur (claude.ai/code = cloud, chat = skills) ; rien à installer sur les PC.
  Script de démarrage cloud (env Default) installe Seshat pour tous les dépôts. Licence MIT gardée (comme caveman, superpowers).
  Reste à faire par l'utilisateur sur GitHub : description et topics (je n'ai pas le droit de modifier les réglages du dépôt).
- Renommé econome -> Seshat (nov. 2026) : plugin plugins/seshat, installation `seshat@seshat`, dépôt 0Aqua/seshat (public). En-tête des règles du plugin : « Règles de travail Seshat (plugin) », cité tel quel dans la description du skill regles-de-travail (ne pas changer l'un sans l'autre). Revérifié : serie-mixte-seshat.
- Mesuré (108 conversations, Opus 5.5) : skills d'origine / nettoyés / légers contre « sans ». Voir README, ANALYSE.md, resultats/.
- Mesuré aussi (nov. 2026) : v2 et plugin (banc/resultats/serie-v2, 81 conv.) + test long (banc/resultats/long-v2). Chiffres dans README et ANALYSE.md.
- Skills installés sur claude.ai = v2 du dépôt (vérifié).
- FINI : skills v3 + plugin 0.3.0 mesurés (serie-finale 60 conv., long-finale 4 chaînes). Rapport : docs/RAPPORT.md, PDF par docs/faire_pdf.py, graphiques par banc/rapport.py. L'utilisateur doit importer la v3 finale sur claude.ai (supprimer npassation).
- Skills + plugin ensemble (cas réel : skills claude.ai synchronisés dans Claude Code) : description de regles-de-travail dit de ne pas l'ouvrir si les règles du plugin sont là. Testé (serie-mixte, variante mixte) : skill jamais ouvert avec plugin, toujours ouvert sans. `.claude/settings.json` active le plugin pour les sessions de ce dépôt.
- Simulation d'une journée : banc/simulation.py (résultats dans README et ANALYSE.md).
- Règle 7 refaite (v3 + plugin) : passation conseillée si conversation grosse ET bon moment (ou retour de pause), une seule ligne, une seule fois, « ok » suffit. Variante split ajoutée à passation. Case à cocher refusée (intrusive, n'économise rien) ; message de passation écrit d'avance refusé (gain faible, la passation fait aussi tests/notes/push).
- Lancer une série est bloqué par le contrôle des permissions : attendre l'accord explicite de l'utilisateur (redemander).

## Carte du code
- `banc/lancer.py` : prépare config + projet neufs, lance `claude -p`, vérifie. VARIANTES (skills) et PLUGINS (--plugin-dir).
- `banc/analyser.py` : mesures.csv + resume.md ; tokens nets = brut - base x étapes (base = t0_base « sans »).
- `banc/graphiques.py` : PNG (VARIANTES=... pour filtrer ; besoin de matplotlib). `banc/long.py` : 8 tâches à la suite, continu ou avec passation ; `banc/analyser_long.py` le mesure.
- `lancer.py --debut N` : compléter une série à partir de la répétition N (copier d'abord les dossiers des répétitions déjà faites).
- `banc/rapport.py` : graphiques docs/graphiques + tableau de toutes les versions ; `docs/faire_pdf.py` : PDF (markdown + Playwright Node).
- `banc/comparer.py` : compare deux séries (moyennes par variante, règles).
- `banc/taches.json` : prompts exacts. `banc/verif/` : vérifs cachées. `banc/fixtures/` : 3 projets (aventure généré par scripts/).

## Décisions
- Toutes les règles de l'utilisateur gardées ; une info à un seul endroit.
- Un seul skill de règles à ouvrir (2 = plus cher, mesuré).
- Résultats honnêtes dans le README, même défavorables (skills = +30 % de coût, notes 2x plus à jour).

## Pièges
- Script de démarrage cloud (environnement Default) : installe Seshat à chaque session, vérifié dans une session neuve (règles chargées, seshat@seshat activé). Il installe Seshat pour l'utilisateur : lancer.py retire enabledPlugins de la config copiée (sinon « sans » aurait le plugin). Vérifier dans flux.jsonl (init, plugins) après avoir recréé CFG_BASE.
- total_cost_usd est CUMULÉ depuis le début de la session : après --resume il compte les tâches d'avant. Coût recalculé sur les tokens (analyser.py, PRIX).
- CFG_BASE (lancer.py, /tmp/claude-0/cfg) = copie de ~/.claude (sans projects, sessions, backups, shell-snapshots, todos, session-env) + ~/.claude.json ; à recréer dans chaque machine.
- Enlever CLAUDE_CODE_SYNC_SKILLS de l'env, sinon la synchro remet les skills perso dans « sans ». Ne pas modifier manifest.json.
- Vérifier dans flux.jsonl (init : skills, plugin_errors, hook_response) que la variante est bien chargée :
  le hook des plugins A/B était vide (bug de construire_variantes.py, corrigé) -> leurs 34 conversations ne valent rien.
