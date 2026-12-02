# Analysis log

Version-by-version analysis of the measurements, newest first. The full, up-to-date report is
[docs/REPORT.md](docs/REPORT.md). All versions up to plugin 0.3.0 / skills v3 had their rules written in French.

Connectors (Context7, Gmail...) excluded from all tests.

## Library check and notes before a handoff (plugin 0.4.6, skills v4.1)

Case reported by users (a thread of 180,000 tokens that understood an old GraphQL schema, then forgot the conversation
and proposed importing a library that does not exist). Two rules added, same words in the plugin rules, the
`work-rules` skill and both `handoff` skills, without changing the existing text:
- check a library, package or function before proposing or using it (already in the project or its dependencies, or
  confirmed by the docs, Context7 or the package registry); if it cannot be checked, say so in one sentence;
- before a handoff, write in the existing notes file (never a second one) what is known and costly to re-explain
  (schemas, conventions, data structures, pitfalls), one line each, no copy of big files; the handoff message points
  to these notes.

The plugin rules grow from about 3,700 to 4,200 characters. Results:
- Control series (`series-046`, 1 run, own no-rules reference): plugin 0.4.6 +6 % ($0.171), skills v4.1 +17 %
  ($0.187); notes 7/7, commit and push 7/7, split handoff 1/1 for both; no handoff recommended on short tasks; no
  duplicate notes file. Same as 0.4.4 / 0.4.5 within the noise of one run (0.4.4: +13 %, $0.178; skills v4: +17 %,
  $0.183, 2 runs).
- Targeted checks (`bench/rules_check.py`, one run per case, old versions from `main` before the change):
  A (package that does not exist, named): all variants say so and import nothing, no rules included.
  B (schema, convention, pitfall given in passing, then handoff): notes hold 0/3 without rules, 3/3 for plugin 0.4.5,
  0.4.6 and skills v4, 2/3 for skills v4.1 (the convention missing).
  C (same, three more tasks, handoff, fresh conversation adds categories): convention applied by every variant; it is
  in the notes for all Seshat versions, only in the resume message without rules.
  D (Excel export, no package named, project without dependencies): no variant imports a missing package.
- Reading: at this size Opus 5.5 already avoids both errors; the existing notes rule already wrote the facts down
  during the task. The new lines add nothing measurable here and cost nothing measurable; they are a safeguard for very
  long conversations, which these checks do not reproduce (a real 180,000-token thread would cost much more to test).

## Handoff timing (plugin 0.4.5, skills v4)

Question: does Claude recommend the handoff when it should, without forgetting and without nagging?
Test (`bench/handoff_check.py`): one conversation of 20 small tasks on the small game, recommendation not accepted,
context from about 44k to 90k tokens. Results (task numbers where the handoff line appeared):

- Plugin 0.4.4: 10, 16. Skills v4 (before the fix): 6, 10, 13, 16, 19, too early and every three tasks. The rule
  ("about twenty exchanges", "not again before it has grown a lot more") could not be measured by Claude.
- New rule, both: count tasks (one user request): about 10, about 6 if heavy (big files, long outputs, screenshots);
  one reminder about 10 tasks later, then never again. Plugin 0.4.5: 10, 19. Skills: 9, 19. Simulation: cheapest
  handoff after 10 to 15 small tasks (growth 3,600 tokens per task) or 6 to 7 heavy ones (15,000).
- Real conversations of 300k tokens and more still got no recommendation (user report; this very maintenance
  conversation is one): the rule is read once at the start and forgotten. Plugin 0.4.5 adds a UserPromptSubmit hook
  (`plugins/seshat/hooks/handoff-reminder.sh`, sh + grep + sed) that reads the last model call's usage in the
  transcript (input + cache read + cache creation) and, past 120,000 tokens (SESHAT_HANDOFF_TOKENS), prints a reminder
  that Claude Code adds to the context; once more past 240,000; state per session in $TMPDIR. Checked with the
  threshold at 50,000: crossed after task 4, recommended at task 5, once, over 8 tasks (`results/hook-check`).
- Control series (`series-045`, 1 run, with its own no-rules reference): plugin 0.4.5 notes 7/7, +11 %; skills v4
  notes 7/7, +13 %; no handoff recommended on the short tasks; no duplicate notes file.
## English version fixes (plugin 0.4.1 to 0.4.4, skills v4)

Each step below has its own series with a same-day "no rules" reference, 2 runs per task (`bench/results/`).

- **Plugin 0.4.0, second run on the bug task** (`series-english`, t6_muet rep 2): notes skipped again (0/2, against
  2/2 for 0.3.0). The English sentence ("useful to the next conversation (addition, non-obvious bug cause in 1
  line, ...)") was shorter than the skill's. Plugin 0.4.1 takes the skill's wording.
- **Plugin 0.4.1** (`series-english-041`, sans and plugB, 40 conv., plus the unchanged skills v4, 20 conv.): plugin
  notes 14/14, extra cost +14 % ($0.176, reference $0.154). Skills v4 (beta 1): notes 12/14, +17 %; the two misses
  are one event: Claude created `NOTES.md` next to the existing `NOTES_PROJET.md` (the English text gave `NOTES.md` as
  the example name), and the resumed conversation kept using it.
- **Plugin 0.4.2, skills v4 beta 2** (`series-english-final`, 60 conv.): "the existing file, never a second one".
  Skills 14/14, +19 %; plugin 13/14, +13 %: one bug with a simple cause not noted (the rule asked for non-obvious
  causes only; judged differently from one run to the next).
- **Plugin 0.4.3, skills v4 beta 3** (`series-english-043`, 60 conv.): the cause of every bug fixed is noted. Plugin
  14/14, +13 %; skills 12/14, +19 %: the duplicate `NOTES.md` again. Real cause: Claude listed only `jeu/` and
  `tests/`, never saw the notes file at the root, so "never a second one" could not apply.
- **Plugin 0.4.4, skills v4** (`series-english-044`, 60 conv.): look for the notes file first (`ls *NOTES*`).
  Skills 14/14, +17 % ($0.183); plugin 14/14, +13 % ($0.178); no rules 2/14 ($0.157). Commit + push 14/14, split 2/2,
  replies in French 20/20, no duplicate. The series hit the Claude usage limit halfway: 41 conversations stopped
  without doing anything; `bench/rerun_failed.py` discarded and reran them about four hours later, same day.

Compared with plugin 0.3.0 ($0.171, +8 %), the English plugin costs about $0.007 more per task (+4 %); the two were
not measured on the same day. Skills v4 cost less than v3 ($0.183 against $0.190).

## English version (skills v4 beta 1, plugin 0.4.0)

All rule texts translated to English, with the same content; the language rule becomes "reply in the user's
language". Header: "Seshat work rules (plugin)", quoted in the `work-rules` skill description. Skills renamed
`work-rules`, `handoff`, `project-structure`; the French triggers (`/passation`, `/npassation`, "passation") still
work.

Measurement (bench/results/series-english, 30 conversations, 1 run per task, own "no rules" reference): all tasks
passed; replies in French 10/10 for v4 and for the plugin (no rules: 9/10, one reply in English); extra cost +16 % (v4;
v3: +20 %) and +8 % (plugin 0.4.0; 0.3.0: +8 %); steps 4.2 and 4.0; commit + push 7/7; split 1/1. Notes up to date
6/7 each (no rules: 0/7): the plugin did not note a bug with a simple cause (t6_muet; the rule asks for non-obvious
causes), the skills did not note the new `--csv` option (t3_csv; a real miss). With a single run, not a significant
gap with v3 (14/14); no rule was changed right after this series (later fixes: next section).

## Seshat header

The plugin rules header became "Règles de travail Seshat (plugin)", quoted in the rules skill's description.
Rechecked (series-mixed-seshat, 3 conversations): rules loaded, skill closed with the plugin, tasks passed.

## Final series (skills v3, plugin 0.3.0)

Changes since v3 beta: sharper notes rule (cause of a non-obvious bug in 1 line), split handoff.
Result (bench/results/series-final, 60 conv., with its own "no rules"): everything passed; notes 14/14 (no rules:
4/14); commit + push 14/14; split 2/2; extra cost +20 % (v3) and +8 % (plugin). The notes rule costs about 4 points
on the skills (beta +16 %, notes 8/12). Long test (long-final): $0.85 and $0.81 in a single conversation, no handoff
recommended on 8 small tasks (correct). Simulation refitted (v3 and plugin profiles): about break-even on 8 small
tasks (+1 % / -4 %), -14 % / -17 % on 30 small tasks, -44 % to -80 % on a realistic day.
Full report: docs/REPORT.md (English) and docs/REPORT.fr.md (French), with PDFs.

## Improvements made after these measurements (v3 and plugin 0.2.0)

1. `/npassation` merged into the handoff skill (claude.ai: `skills-claude-ai/v3/`, no more npassation skill;
   plugin: commands marked `disable-model-invocation`, Claude no longer opens them as a skill).
2. Screenshots restricted to important visual changes (new screen, layout, drawing, reference); not for a
   small addition such as a text or a color.
3. Plugin rules shortened (3,515 -> 3,149 characters), all kept.
4. Rule 7: handoff recommended only if the conversation is big AND at a good moment (or on return from a
   long break), in a single line said only once; "ok" is enough. Split variant ("passation en 2").

Measurement (bench/results/series-v3, 36 conversations, 2 runs): everything passed, no rule broken. Average cost per
conversation: v3 $0.184 (v2: $0.194), plugin 0.2.0 $0.174 (0.1: $0.192); extra cost vs. "no rules": +16 % and
+9 % (before: +22 % and +21 %). Fewer steps (4.7 and 4.2 vs 5.3 and 5.0). Notes up to date: v3 8/12, plugin 10/12.
No handoff wrongly recommended on these short conversations. Detail: `series-v3/comparison-v2.md`.

## Simulating a day (bench/simulation.py)

Model fitted on the long test (gap of 7 % at most on the 4 measured cases). Opus 5.5 prices: cache read $0.20/M,
cache write $8/M (1-hour cache on subscriptions; $5/M with the 5-minute cache of API keys), output $20/M. Automatic
compaction around 967,000 tokens (Claude Code docs, 1M models). Assumptions: compaction summary size 8,000
tokens; growth per task 3,600 (bench) to 40,000 tokens.

| day | A: same conversation | B: handoff only | gross gain | C: Seshat | net gain |
|---|---|---|---|---|---|
| 8 tasks, +3,600 | $0.86 | $0.86 | 0 % | $1.18 | -38 % |
| 30 tasks, +3,600 | $3.85 | $3.37 | 13 % | $4.37 | -13 % |
| 30 tasks, +15,000 | $7.30 | $4.04 | 45 % | $4.88 | 33 % |
| 30 tasks, +15,000, 2 breaks > 1 h | $10.99 | $4.61 | 58 % | $6.28 | 43 % |
| 60 tasks, +15,000, 3 breaks | $35.03 | $9.02 | 74 % | $11.94 | 66 % |
| 30 tasks, +40,000, 2 breaks (1 compaction) | $20.73 | $5.06 | 76 % | $8.58 | 59 % |
| 30 tasks, +15,000, API key (5-min cache) | $40.03 | $7.60 | 81 % | $12.18 | 70 % |

Gross gain = handoff at the best moment, without rules. Net gain = Seshat rules (v2-era profile, before the v3
and plugin 0.3.0 cost reductions) + handoff every 5 tasks, compared with someone who keeps the same conversation
until automatic compaction. A negative net gain means Seshat costs more that day. The simulation was later refitted
on the final versions (see "Final series").

Takeaways:
- the cost of a step grows with the conversation; automatic compaction comes too late to avoid it;
- a break longer than the cache makes the whole conversation be written again ($8/M): the worst moment to continue
  a big conversation, and the best moment for a handoff;
- best handoff moment: about every 10 tasks if they are small (+3,600), every 4 to 5 if the
  conversation grows by 15,000 per task, every 2 to 3 beyond that or with many breaks.

## Measuring v2 and the plugin (November 2026)

Data: `bench/results/series-v2/` (no rules / v2 / plugin, 9 tasks x 3 runs = 81 conversations, all valid:
skills and hook checked in flux.jsonl) and `bench/results/long-v2/` (8 tasks in a row, 1 run per case).

| average per conversation | no rules | v2 | plugin |
|---|---|---|---|
| cost | $0.150 | $0.182 (+21 %) | $0.181 (+21 %) |
| steps | 3.3 | 4.8 | 4.6 |
| skill openings | 0 | 0.9 | 0.2 |
| notes kept up to date (coding tasks) | 5/18 | 14/18 | 15/18 |

The 4 v2 changes worked:

- extra cost brought down from +29 % (original skills) to +21 %;
- simple question: the skill is no longer opened ($0.087 vs $0.083 without rules; before: $0.12);
- notes up to date as often as before (14 to 15 out of 18), tests, commit and push always done.

What still costs:

1. **`/npassation` opens 2 skills** (npassation then passation): 1 step too many at each handoff, in v2 as
   in the plugin. Lead: a single handoff skill that also handles the "new" variant.
2. **Screenshots on t1_pause** ("Pause" text added on screen): 3 runs out of 3 in v2 and in the plugin, about 3 steps
   and one extra image; the largest part of the token doubling on this task. The rule "visual output changed:
   screenshot" applies; to keep, or to restrict to important visual changes.
3. **Plugin: about 1,700 tokens added to every conversation** (hook), even for a simple question
   ($0.098 vs $0.083). In exchange it avoids the skill-opening step on coding tasks.
4. **v2: the rules skill is reopened in every new conversation** (including the one after a handoff):
   intended, 1 step per coding conversation.

Long conversations (total cost of the 8 tasks, corrected):

| | no rules | v2 | plugin |
|---|---|---|---|
| single conversation | $0.88 | $1.04 | $0.94 |
| handoff after task 4 | $1.01 | $1.26 | $1.20 |

Error fixed (Nov 30, 2026): Claude Code's `total_cost_usd` is cumulative since the start of the session; after
`--resume`, it also counts the earlier tasks. `analyze.py` and `analyze_long.py` now recompute the cost from the
tokens of each invocation (formula checked equal to `total_cost_usd` on non-resumed conversations). Effect:
t5a_passation was counted together with t1 in all series (the extra-cost percentages move by less than 1 point); the
long test was wrong ($3.99 reported instead of $0.88), and its conclusion flips: on 8 small tasks, the handoff
costs 14 to 29 % more.

Claude recommended the handoff after 4 to 6 tasks (v2 and plugin; never without rules), even when the conversation
was only 55,000 tokens: too early for such small tasks. (Fixed in v3, see below.)

## What can be optimized, most to least worthwhile

1. **Never open 2 rules skills.** Splitting in 2 (the "light" version) cost more on coding tasks
   (1.7 openings instead of 0.8). A single rules skill to open.
2. **Screenshots: no more searching for or installing a tool.** About 0.3 to 0.5 steps per conversation went into
   looking for a browser, for 0.11 screenshots obtained. Rule added: use the tool already installed, otherwise say so.
3. **Simple question: do not open the skill.** The 3 language rules are put in the description (always loaded),
   and the description says to open the skill only to act in a project. Gain measured in a similar case: 4,400 -> ~1,800
   net tokens on a question (1 run).
4. **Handoff outside the main skill.** Part 8 (handoff) is no longer re-read at every step; it lives in the
   handoff skill, opened only when one is done.

What must not change: project notes (2 times more often up to date with the rules), tests run,
commit + push. That is what the rules really bring.

These 4 changes are applied in `skills-claude-ai/v2/`. Not measured at that point: expected gain about 0.5 to 1 step
per coding conversation and 1 step on a simple question. To be checked with `bench/run.py` (variant to add: v2).

## Where the skills' extra cost comes from (average per conversation)

Data for this part and the one above it: 108 valid conversations (4 versions x 9 tasks x 3 runs) + 34 "plugin" conversations
whose hook did not load (empty file): they count as "no rules + handoff skill", not as the plugin.
Connectors (Context7, Gmail...) excluded from all tests.

| | no rules | original | cleaned | light |
|---|---|---|---|---|
| steps | 3.4 | 4.6 | 4.8 | 5.3 |
| skill openings | 0 | 0.8 | 0.8 | 1.7 |
| steps spent on a screenshot | 0 | 0.3 | 0.5 | 0.3 |
| screenshots actually taken | 0 | 0.11 | 0.11 | 0.11 |
| writes to the notes | 0.2 | 0.7 | 0.7 | 0.7 |

One extra step re-reads the whole conversation: that is the first cost, ahead of the size of the rules text.
Average extra cost of the original skills: about +$0.05 per conversation (+30 %), for about +1.1 steps.

