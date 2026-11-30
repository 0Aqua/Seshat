# Seshat

Seshat : plugin Claude Code et skills claude.ai (règles de travail, textes en anglais, réponses dans la langue de
l'utilisateur) + banc de test qui les mesure. Dépôt public en anglais ; rapport aussi en français (`docs/REPORT.fr.md`).

- Plugin : `plugins/seshat/` (règles injectées par hook : `rules/rules.md`). Skills claude.ai : `skills-claude-ai/v4/` (v2, v3 = anciennes versions françaises mesurées, gardées pour comparer).
- Banc : `bench/` (run.py lance des conversations neuves, analyze.py mesure, charts.py dessine).
- Vérif rapide : `python3 -m py_compile bench/*.py` ; plugin : `claude plugin validate plugins/seshat`.
- Tests réels = conversations Claude qui consomment la limite de l'utilisateur : toujours demander avant, commencer par `--rep 1`.
- Stats : connecteurs (Context7, Gmail...) toujours exclus.
- Livrer : commit sur `main`, push (passage en anglais : branche `anglais` tant que la série v4 n'est pas mesurée). Dépôt public : textes pro et transparents (tous les chiffres, même défavorables).
- Ne pas réécrire le texte des règles (`rules.md`, skills) sans refaire les mesures : les chiffres publiés en dépendent.
