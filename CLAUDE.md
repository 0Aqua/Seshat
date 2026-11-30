# Seshat

Seshat (ex-econome) : plugin Claude Code et skills claude.ai en français (règles de travail) + banc de test qui les mesure.

- Plugin : `plugins/seshat/` (règles injectées par hook : `regles/regles.md`). Skills claude.ai : `skills-claude-ai/v3/` (v2 = version mesurée, gardée pour comparer).
- Banc : `banc/` (lancer.py lance des conversations neuves, analyser.py mesure, graphiques.py dessine).
- Vérif rapide : `python3 -m py_compile banc/*.py` ; plugin : `claude plugin validate plugins/seshat`.
- Tests réels = conversations Claude qui consomment la limite de l'utilisateur : toujours demander avant, commencer par `--rep 1`.
- Stats : connecteurs (Context7, Gmail...) toujours exclus.
- Livrer : commit sur `main`, push. Dépôt public : textes pro et transparents (tous les chiffres, même défavorables).
- Ne pas réécrire le texte des règles (`regles.md`, skills) sans refaire les mesures : les chiffres publiés en dépendent.
