# Notes du projet Seshat

## État
- FAIT (déc. 2026, fusionné dans main) : tout traduit en anglais (skills v4 work-rules/handoff/
  project-structure, plugin 0.4.0 avec rules/rules.md, README, ANALYSE, docs/REPORT.md + REPORT.fr.md et leurs PDF,
  graphiques). Règle de langue : « reply in the user's language ». /passation et /npassation gardés comme déclencheurs.
  En-tête du hook « Seshat work rules (plugin) » = cité dans la description de work-rules (ne pas changer l'un sans l'autre).
  Rapport et README : toujours distinguer « surcoût par tâche » (payé à chaque tâche) et « coût par journée » (gain
  seulement quand la conversation grossit ; journée courte = à peu près pareil, pas de passation proposée).
  Rapports et README : d'abord ce que Seshat apporte (chiffres), puis ce qu'il coûte, puis le détail (demande).
  PDF : make_pdf.py colore chaque ligne (ou colonne si 1re colonne « Version ») : vert foncé = meilleur, rouge = pire.
  L'utilisateur a déjà importé les skills v4 sur claude.ai (ils attendent l'en-tête anglais du plugin 0.4.0).
  CLAUDE.md, notes et contenu du code du banc restent en français ; noms de dossiers, fichiers, séries et options en anglais (bench/, results/, run.py, --variants, --name...). Identifiants dans les données gardés (variantes sans/plugB, tâches t1_pause..., colonnes des CSV, projets de test). L'ancien nom du projet n'est plus cité nulle part (demande).
- PASSATION (déc. 2026) : plugin 0.4.5 = 0.4.4 + règle « environ 10 tâches (6 si lourdes), un rappel 10 tâches plus
  tard » + hook UserPromptSubmit `hooks/handoff-reminder.sh` (taille réelle lue dans le transcript, rappel à 120k et
  240k tokens, SESHAT_HANDOFF_TOKENS pour tester). Skills v4 : même règle de comptage (pas de hook possible). Testé :
  bench/handoff_check.py (20 tâches) plugin 10 et 19, skills 9 et 19 ; hook à 50k : tâche 5, une fois ; series-045
  (1 essai) notes 7/7 chacun, +11 % / +13 %. Cause trouvée : la règle seule était oubliée à 300k tokens (signalé par
  l'utilisateur). Le format du transcript n'est pas documenté : si le hook se tait, vérifier "usage" dans le .jsonl.
- ACTUEL (déc. 2026, fusionné dans main, branche `regle-biblio-notes` à supprimer sur GitHub par l'utilisateur) : plugin 0.4.6 + skills v4.1 (dossier v4)
  = 0.4.5 + 2 lignes (cas TikTok : fil de 180k tokens qui oublie un schéma et invente une bibliothèque), mêmes mots dans
  rules.md (B), work-rules (parties 6 et 7), handoff v4 et handoff du plugin (étape 3) : vérifier bibliothèque/paquet/
  fonction avant de la proposer, sinon le dire ; avant passation, l'acquis coûteux à réexpliquer dans le fichier de notes
  existant. Mesuré : series-046 (1 essai) plugin +6 % (0,171 $), skills +17 % (0,187 $), notes/commit/push 7/7, split 1/1.
  bench/rules_check.py (scénarios A-D, --ancien pour comparer à main) : toutes les versions réussissent, même sans règles
  (Opus 5.5 ne fait pas l'erreur à cette taille) ; seule différence : sans règles la convention n'est pas dans les notes.
  Garde-fou pour les très longues conversations, effet non mesuré (dit dans README/REPORT/ANALYSIS). Rapports réordonnés :
  plus récent en haut partout (report.py : ACTUELLES puis plugin puis skills, décroissant ; ANALYSIS inversé).
  L'utilisateur doit réimporter work-rules et handoff sur claude.ai. Script cloud : ajouter marketplace update + plugin
  update (fait sur l'env Default, sinon la machine garde la 1re version installée ; README à jour).
- PRÉCÉDENT (déc. 2026) : plugin 0.4.4 + skills v4, mesurés dans series-english-044 (60 conv., 2 essais) : notes 14/14
  chacun (sans : 2/14), surcoût +13 % (plugin, 0,178 $) et +17 % (skills, 0,183 $), commit/push 14/14, aucun doublon.
  Trois corrections de la règle des notes depuis 0.4.0 (détail : REPORT partie 7, ANALYSIS dernière partie) :
  phrase complète du skill (0.4.1), fichier de notes existant cherché d'abord avec `ls *NOTES*` et jamais un second
  (0.4.4), cause de chaque bug notée, plus de « non évidente » (0.4.3). Rapports réordonnés (actuel d'abord, historique
  chronologique). L'utilisateur doit réimporter les skills v4 sur claude.ai (work-rules a changé).
- Reste possible : vérifier en vrai skills v4 + plugin 0.4.4 ensemble (variante mixte, ~3 conv., accord avant ; en v3 + 0.3.0 : skill jamais ouvert avec plugin). Branche `anglais` fusionnée, à supprimer sur GitHub par l'utilisateur (permissions).
- Utilisateur : laptop et fixe via navigateur (claude.ai/code = cloud, chat = skills) ; rien à installer sur les PC.
  Script de démarrage cloud (env Default) installe Seshat pour tous les dépôts. Licence MIT gardée (comme caveman, superpowers).
  Description et topics GitHub mis par l'utilisateur (vérifiés). Je n'ai pas le droit de modifier les réglages du dépôt.
- Promotion, suite (1er déc. 2026) : Show HN refusé (compte HN trop récent : se servir du compte 2-3 semaines puis
  réessayer, texte prêt). r/ClaudeCode : publication bloquée par le karma ; option = commentaire dans le « Weekly
  Showcase Thread » (règle 5 : post complet seulement si détaillé, flair « Built with Claude Code »). Chiffres à jour
  pour les textes : notes 14/14 contre 2/14, commit/push 14/14 contre 12/14, +13 % par tâche (plugin), -46 à -80 % sur
  une longue journée (simulé). L'utilisateur doit réimporter les skills v4 et peut supprimer les branches fusionnées
  `regle-notes`, `regle-passation`.
- Promotion (déc. 2026) : commentaire posté dans le Megathread « Show us what you've created » de r/ClaudeAI (post complet refusé : il faut 50 de karma, et la règle 7 demande d'expliquer comment Claude a servi). PR ouverte sur BehiSecc/awesome-claude-skills. ccplugins/awesome-claude-code-plugins : PR fermées. hesreallyhim/awesome-claude-code : formulaire d'issue seulement (pas de PR, rempli à la main), possible à partir du 11 déc. (dépôt de 14 jours). À faire par l'utilisateur : image de partage (Settings > Social preview, docs/logo/social-preview.png). Idée proposée : tableau « où en est-on » en haut d'ANALYSIS.md.
- Logo (déc. 2026, choisi par l'utilisateur) : étoile à 7 branches d'un seul trait tressé (hypotrochoïde 7/2), dégradé or-corail-bleu, police Sora. docs/logo/ : make_logo.py (SVG) puis node render.js (PNG, social-preview.png à mettre à la main dans Settings du dépôt). Pistes refusées : diaphragme (trop proche d'Aperture), S-règle.
- Seshat : plugin plugins/seshat, installation `seshat@seshat`, dépôt 0Aqua/seshat (public). (L'ancien en-tête français, « Règles de travail Seshat (plugin) », vaut pour 0.3.0 / v3 ; revérifié : series-mixed-seshat.)
- Mesuré (108 conversations, Opus 5.5) : skills d'origine / nettoyés / légers contre « sans ». Voir README, ANALYSIS.md, results/.
- Mesuré aussi (nov. 2026) : v2 et plugin (bench/results/series-v2, 81 conv.) + test long (bench/results/long-v2). Chiffres dans README et ANALYSIS.md.
- Skills installés sur claude.ai = v4 du dépôt (vérifié par la synchro, déc. 2026).
- FINI : skills v3 + plugin 0.3.0 mesurés (series-final 60 conv., long-final 4 chaînes). Rapport : docs/REPORT.md, PDF par docs/make_pdf.py, graphiques par bench/report.py.
- Skills + plugin ensemble (cas réel : skills claude.ai synchronisés dans Claude Code) : description du skill de règles (work-rules en v4) dit de ne pas l'ouvrir si les règles du plugin sont là. Testé (series-mixed, variante mixte) : skill jamais ouvert avec plugin, toujours ouvert sans. `.claude/settings.json` active le plugin pour les sessions de ce dépôt.
- Simulation d'une journée : bench/simulation.py (résultats dans README et ANALYSIS.md).
- Règle 7 refaite (v3 + plugin) : passation conseillée si conversation grosse ET bon moment (ou retour de pause), une seule ligne, une seule fois, « ok » suffit. Variante split ajoutée à passation. Case à cocher refusée (intrusive, n'économise rien) ; message de passation écrit d'avance refusé (gain faible, la passation fait aussi tests/notes/push).
- Limite d'usage Claude (5 h) atteinte pendant une série : les conversations finissent en code=1 sans rien faire.
  `python3 bench/rerun_failed.py bench/results/<serie>` relance les manquantes/échouées (chaîne t1-t5a-t5b entière).
- report.py et make_pdf.py demandent `pip install matplotlib markdown` dans une machine neuve.
- Lancer une série est bloqué par le contrôle des permissions : attendre l'accord explicite de l'utilisateur (redemander).

## Carte du code
- `bench/run.py` : prépare config + projet neufs, lance `claude -p`, vérifie. VARIANTES (skills) et PLUGINS (--plugin-dir).
- `bench/analyze.py` : measurements.csv + summary.md ; tokens nets = brut - base x étapes (base = t0_base « sans »).
- `bench/charts.py` : PNG (VARIANTES=... pour filtrer ; besoin de matplotlib). `bench/long.py` : 8 tâches à la suite, continu ou avec passation ; `bench/analyze_long.py` le mesure.
- `run.py --start N` : compléter une série à partir de la répétition N (copier d'abord les dossiers des répétitions déjà faites).
- `bench/report.py` : graphiques docs/graphiques + tableau de toutes les versions ; `docs/make_pdf.py` : PDF (markdown + Playwright Node).
- `bench/compare.py` : compare deux séries (moyennes par variante, règles).
- `bench/rerun_failed.py` : relance les conversations échouées ou manquantes d'une série (limite d'usage).
- `bench/tasks.json` : prompts exacts. `bench/checks/` : vérifs cachées. `bench/fixtures/` : 3 projets (aventure généré par scripts/).

## Décisions
- Toutes les règles de l'utilisateur gardées ; une info à un seul endroit.
- Un seul skill de règles à ouvrir (2 = plus cher, mesuré).
- Résultats honnêtes dans le README, même défavorables (skills = +30 % de coût, notes 2x plus à jour).

## Pièges
- Test ciblé des règles : `python3 bench/rules_check.py --scenarios A,B,C,D` ; comparer à une ancienne version avec `git archive <commit> plugins/seshat skills-claude-ai/v4 | tar x -C /tmp/ancien` puis `--ancien /tmp/ancien --variants plugOld,v4old`.
- Pendant une série, le hook Stop de la session demande de commiter les résultats qui s'écrivent : attendre la fin (attente au premier plan) plutôt que commiter à chaque tour.
- Relancer analyze.py sur series-final, series-v3, series-mixed* donne car_resultats -1 sur quelques lignes : l'ancien nom (7 lettres) a été remplacé par seshat (6) dans les flux.jsonl. Garder les measurements.csv d'origine (colonne non publiée).
- Données brutes (info.json, flux.jsonl) : ne jamais les modifier par un remplacement global (chemins et texte de passation sont mesurés).
- Script de démarrage cloud (environnement Default) : installe Seshat à chaque session, vérifié dans une session neuve (règles chargées, seshat@seshat activé). Il installe Seshat pour l'utilisateur : run.py retire enabledPlugins de la config copiée (sinon « sans » aurait le plugin). Vérifier dans flux.jsonl (init, plugins) après avoir recréé CFG_BASE.
- total_cost_usd est CUMULÉ depuis le début de la session : après --resume il compte les tâches d'avant. Coût recalculé sur les tokens (analyze.py, PRIX).
- CFG_BASE (run.py, /tmp/claude-0/cfg) = copie de ~/.claude (sans projects, sessions, backups, shell-snapshots, todos, session-env) + ~/.claude.json ; à recréer dans chaque machine.
- Enlever CLAUDE_CODE_SYNC_SKILLS de l'env, sinon la synchro remet les skills perso dans « sans ». Ne pas modifier manifest.json.
- Vérifier dans flux.jsonl (init : skills, plugin_errors, hook_response) que la variante est bien chargée :
  le hook des plugins A/B était vide (bug de construire_variantes.py, corrigé) -> leurs 34 conversations ne valent rien.
