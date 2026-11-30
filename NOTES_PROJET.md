# Notes du projet econome

## État
- Mesuré (108 conversations, Opus 5.5) : skills d'origine / nettoyés / légers contre « sans ». Voir README, ANALYSE.md, resultats/.
- Mesuré aussi (nov. 2026) : v2 et plugin (banc/resultats/serie-v2, 81 conv.) + test long (banc/resultats/long-v2). Chiffres dans README et ANALYSE.md.
- Skills installés sur claude.ai = v2 du dépôt (vérifié).
- Améliorations faites (skills-claude-ai/v3, plugin 0.2.0) mais PAS mesurées : lancer serie-v3 (v3,plugB --rep 2). L'utilisateur doit installer la v3 sur claude.ai (supprimer npassation).
- Simulation d'une journée : banc/simulation.py (résultats dans README et ANALYSE.md).
- Piste suivante : conseiller la passation selon la taille de la conversation et après une pause, pas après 4-6 petites tâches (trop tôt, mesuré).
- Série serie-v3 bloquée par le contrôle des permissions : attendre l'accord explicite de l'utilisateur avant de la lancer.

## Carte du code
- `banc/lancer.py` : prépare config + projet neufs, lance `claude -p`, vérifie. VARIANTES (skills) et PLUGINS (--plugin-dir).
- `banc/analyser.py` : mesures.csv + resume.md ; tokens nets = brut - base x étapes (base = t0_base « sans »).
- `banc/graphiques.py` : PNG (VARIANTES=... pour filtrer ; besoin de matplotlib). `banc/long.py` : 8 tâches à la suite, continu ou avec passation ; `banc/analyser_long.py` le mesure.
- `lancer.py --debut N` : compléter une série à partir de la répétition N (copier d'abord les dossiers des répétitions déjà faites).
- `banc/taches.json` : prompts exacts. `banc/verif/` : vérifs cachées. `banc/fixtures/` : 3 projets (aventure généré par scripts/).

## Décisions
- Toutes les règles de l'utilisateur gardées ; une info à un seul endroit.
- Un seul skill de règles à ouvrir (2 = plus cher, mesuré).
- Résultats honnêtes dans le README, même défavorables (skills = +30 % de coût, notes 2x plus à jour).

## Pièges
- total_cost_usd est CUMULÉ depuis le début de la session : après --resume il compte les tâches d'avant. Coût recalculé sur les tokens (analyser.py, PRIX).
- CFG_BASE (lancer.py, /tmp/claude-0/cfg) = copie de ~/.claude (sans projects, sessions, backups, shell-snapshots, todos, session-env) + ~/.claude.json ; à recréer dans chaque machine.
- Enlever CLAUDE_CODE_SYNC_SKILLS de l'env, sinon la synchro remet les skills perso dans « sans ». Ne pas modifier manifest.json.
- Vérifier dans flux.jsonl (init : skills, plugin_errors, hook_response) que la variante est bien chargée :
  le hook des plugins A/B était vide (bug de construire_variantes.py, corrigé) -> leurs 34 conversations ne valent rien.
