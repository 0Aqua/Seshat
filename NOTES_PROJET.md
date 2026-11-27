# Notes du projet econome

## État
- Mesuré (108 conversations, Opus 5.5) : skills d'origine / nettoyés / légers contre « sans ». Voir README, ANALYSE.md, resultats/.
- Écrits mais PAS mesurés : skills v2 (installés sur claude.ai par l'utilisateur), plugin econome (hook), test long (banc/long.py).
- Reste : mesurer v2 et plugin, test long, mettre les chiffres dans README, publier sur GitHub.

## Carte du code
- `banc/lancer.py` : prépare config + projet neufs, lance `claude -p`, vérifie. VARIANTES (skills) et PLUGINS (--plugin-dir).
- `banc/analyser.py` : mesures.csv + resume.md ; tokens nets = brut - base x étapes (base = t0_base « sans »).
- `banc/graphiques.py` : PNG (VARIANTES=... pour filtrer). `banc/long.py` : 8 tâches à la suite, continu ou avec passation.
- `banc/taches.json` : prompts exacts. `banc/verif/` : vérifs cachées. `banc/fixtures/` : 3 projets (aventure généré par scripts/).

## Décisions
- Toutes les règles de l'utilisateur gardées ; une info à un seul endroit.
- Un seul skill de règles à ouvrir (2 = plus cher, mesuré).
- Résultats honnêtes dans le README, même défavorables (skills = +30 % de coût, notes 2x plus à jour).

## Pièges
- CFG_BASE (lancer.py) = copie de la config Claude Code avec les skills synchronisés ; à recréer dans chaque machine.
- Enlever CLAUDE_CODE_SYNC_SKILLS de l'env, sinon la synchro remet les skills perso dans « sans ». Ne pas modifier manifest.json.
- Vérifier dans flux.jsonl (init : skills, plugin_errors, hook_response) que la variante est bien chargée :
  le hook des plugins A/B était vide (bug de construire_variantes.py, corrigé) -> leurs 34 conversations ne valent rien.
