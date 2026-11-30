# econome

Plugin Claude Code et skills claude.ai en français (règles de travail économes) + banc de test qui les mesure.

- Plugin : `plugins/econome/` (règles injectées par hook : `regles/regles.md`). Skills claude.ai : `skills-claude-ai/v3/` (v2 = version mesurée, gardée pour comparer).
- Banc : `banc/` (lancer.py lance des conversations neuves, analyser.py mesure, graphiques.py dessine).
- Vérif rapide : `python3 -m py_compile banc/*.py` ; plugin : `claude plugin validate plugins/econome`.
- Tests réels = conversations Claude qui consomment la limite de l'utilisateur : toujours demander avant, commencer par `--rep 1`.
- Stats : connecteurs (Context7, Gmail...) toujours exclus.
- Livrer : commit sur `main`, push quand un dépôt GitHub existe.
