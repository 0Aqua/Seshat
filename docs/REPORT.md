# Seshat: measurement report

November and December 2026 · Claude Code, Opus 5.5 model, public pricing · 636 short conversations, 25 chains of
2 to 20 tasks · [Version française](REPORT.fr.md) · PDF: [English](REPORT.pdf), [français](REPORT.fr.pdf)

Seshat is a set of work rules for Claude, shipped as a Claude Code plugin and as claude.ai skills; Claude replies in
the user's language. Every figure below compares Seshat with Claude without rules, on the same tasks and the same day.
The report starts with the current versions (plugin 0.4.6, skills v4.1) and gets more detailed further down; the
history of all versions, newest first, is in sections 5 and 7.

## 1. What Seshat brings

### Better work, on every task

| Check (main series, 2 runs per task) | No rules | Skills v4 | Plugin 0.4.4 |
|---|---|---|---|
| Project notes up to date after the task | 2/14 | 14/14 | 14/14 |
| Commit and push done | 12/14 | 14/14 | 14/14 |
| Handoff split into two tasks done correctly | 0/2 | 2/2 | 2/2 |
| Big file read in full without need (fewer is better) | 4/20 | 2/20 | 1/20 |
| Reply in the user's language (French) | 20/20 | 20/20 | 20/20 |
| Tasks passed (hidden tests) | 12/12 | 12/12 | 12/12 |

Up-to-date notes are what let the next conversation pick up the project without re-reading it. This table comes from
the last series with 2 runs per task (plugin 0.4.4, skills v4). The later versions only added short rules (when to
recommend the handoff; check a library before using it; write what was learned in the notes before a handoff); each
was checked with 1 run per task and gives the same results: notes 7/7, commit and push 7/7, split handoff 1/1, no
handoff recommended on these short tasks.

### Lower cost over a working day

The cost of a conversation grows with its history, which is re-read at every step. Seshat proposes a **handoff** at
the right moment: the work is closed cleanly (tests, notes, commit, push) and continues in a fresh, light
conversation. Simulation fitted on measured chains of 8 tasks, compared with one single conversation without rules:

| Working day | No rules, one conversation | Skills | Plugin |
|---|---|---|---|
| 30 tasks, API key (5-minute cache) | $40.03 | $8.45 (-79 %) | $8.11 (-80 %) |
| 60 tasks, 3 breaks | $35.03 | $9.07 (-74 %) | $8.76 (-75 %) |
| 30 tasks, 2 breaks of more than an hour | $10.99 | $4.56 (-58 %) | $4.42 (-60 %) |
| 30 realistic tasks (context +15,000 tokens each) | $7.30 | $4.08 (-44 %) | $3.93 (-46 %) |
| 30 small tasks | $3.85 | $3.31 (-14 %) | $3.18 (-17 %) |
| 8 small tasks | $0.86 | $0.86 (+1 %) | $0.82 (-4 %) |

The longer the day and the more breaks it has, the larger the saving. The chains were measured with skills v3 and
plugin 0.3.0, which carry the same rules in French, apart from the later fixes to the notes rule; per task, the
current versions cost about the same in dollars (section 5).

## 2. What it costs

- **Each task costs a little more**: +13 % with the plugin, +17 % with the skills. Claude verifies and takes notes,
  which adds a few steps, and each step re-reads the whole conversation. The plugin is cheaper because it loads the
  rules without an extra reading step.
- **A short day costs about the same** (last row above). The conversation stays small and cheap to re-read, so a
  handoff would not pay off, and Seshat does not propose one. What you get on a short day is the better work above.
- **A simple question** costs $0.097 with the plugin and $0.085 with the skills, against $0.082 without rules.
- **The current versions cost the same.** Plugin 0.4.6: +6 % ($0.171 per task); skills v4.1: +17 % ($0.187); 1 run
  per task, within the noise of a single run (plugin 0.4.4: +13 %, skills v4: +17 % over 2 runs).

| Figure | What it compares | When it applies |
|---|---|---|
| **Extra cost per task** (+13 %, +17 %) | one task, with Seshat vs. without rules | on every task |
| **Cost per day** (break-even to -80 %) | a whole day: Seshat with handoffs vs. one conversation without rules | grows with the length of the day |

The plugin costs a few points more than version 0.3.0 (+8 %): in dollars, $0.178 per task against $0.171 (about
+4 %), while the same-day reference was slightly cheaper ($0.157 against $0.159). The two were not measured on the
same day. Version 0.4.0 (+8 %) was cheaper because it sometimes skipped the notes (section 7). The skills cost less
than v3 ($0.183 against $0.190).

## 3. Scope

Seshat asks Claude to communicate simply, to avoid useless reads, to verify before announcing that a task is done,
to deliver cleanly (notes, commit, push) and to propose a **handoff**: close the conversation and open a fresh one
when the history becomes expensive. Before the handoff, what the conversation learned and would be costly to explain
again (schemas, conventions, pitfalls) goes into the project notes, and a library or function is checked to exist
before Claude proposes it.

| | Claude Code plugin | claude.ai skills |
|---|---|---|
| Environment | Claude Code (terminal, app, web) | claude.ai chat |
| Rule loading | automatic, at startup | Claude opens the skill before working on a project |
| Extra cost on a short task | +13 % | +17 % |
| Source of the gap | no reading step | opening adds a step, which re-reads the whole conversation |

## 4. Method

- **Real conversations.** `bench/run.py` starts fresh Claude Code conversations, each in a fresh copy of the
  project, without any external connector.
- **Ten tasks on three projects**: a small game, a Python tool, a 5,600-line game. Adding a function, fixing a bug,
  a simple question, handoff, resuming after a handoff, handoff split into two tasks. The prompts are in French
  (`bench/tasks.json`), as written by the user the rules were made for.
- **Automatic checks.** Hidden tests check the result; scripts check the notes, the commit, the push, the reply
  language and the absence of emoji.
- **Same-day reference.** Each series includes Claude without rules, run the same day; the extra cost is expressed
  relative to that reference, which makes series comparable with each other.
- **Cost** computed from tokens at Opus 5.5 public pricing: cache read $0.20, cache write $8, output $20
  per million tokens.

## 5. Detailed results

### Cost and compliance, all versions

Newest first: the current versions, then the plugin, then the skills, each from the newest version to the oldest.

![Extra cost per version](charts/extra-cost.png)

| Version | Conv. | Passed | Mean cost | Extra cost | Steps | Notes updated | Simple question |
|---|---|---|---|---|---|---|---|
| **Plugin 0.4.6 (current)** | 8 | 6/6 | $0.171 | +6 % | 4.0 | 6/6 | $0.096 |
| **Skills v4.1 (current)** | 8 | 6/6 | $0.187 | +17 % | 4.2 | 6/6 | $0.089 |
| Plugin 0.4.5 | 8 | 6/6 | $0.176 | +11 % | 4.4 | 6/6 | $0.099 |
| Plugin 0.4.4 | 16 | 12/12 | $0.178 | +13 % | 4.3 | 12/12 | $0.097 |
| Plugin 0.4.3 | 16 | 12/12 | $0.175 | +13 % | 4.2 | 12/12 | $0.094 |
| Plugin 0.4.2 | 16 | 12/12 | $0.176 | +13 % | 4.4 | 11/12 | $0.094 |
| Plugin 0.4.1 | 16 | 12/12 | $0.176 | +14 % | 4.2 | 12/12 | $0.096 |
| Plugin 0.4.0 (English) | 8 | 6/6 | $0.167 | +8 % | 4.0 | 5/6 | $0.094 |
| Plugin 0.3.0 | 16 | 12/12 | $0.171 | +8 % | 4.1 | 12/12 | $0.097 |
| Plugin 0.2.0 | 16 | 12/12 | $0.174 | +10 % | 4.2 | 10/12 | $0.101 |
| Plugin 0.1 | 24 | 18/18 | $0.192 | +21 % | 5.0 | 15/18 | $0.098 |
| Skills v4 | 8 | 6/6 | $0.179 | +13 % | 4.2 | 6/6 | $0.086 |
| Skills v4 beta 4 | 16 | 12/12 | $0.183 | +17 % | 4.6 | 12/12 | $0.085 |
| Skills v4 beta 3 | 16 | 12/12 | $0.183 | +19 % | 4.5 | 10/12 | $0.085 |
| Skills v4 beta 2 | 16 | 12/12 | $0.186 | +19 % | 4.5 | 12/12 | $0.085 |
| Skills v4 beta 1 (English) | 16 | 12/12 | $0.181 | +17 % | 4.4 | 10/12 | $0.086 |
| Skills v3 | 16 | 12/12 | $0.190 | +20 % | 5.1 | 12/12 | $0.086 |
| Skills v3 beta | 16 | 12/12 | $0.184 | +16 % | 4.7 | 8/12 | $0.085 |
| Skills v2 | 24 | 18/18 | $0.194 | +22 % | 5.3 | 14/18 | $0.087 |
| Light skills | 24 | 18/18 | $0.248 | +31 % | 5.8 | 13/18 | $0.107 |
| Cleaned skills | 24 | 18/18 | $0.254 | +35 % | 5.2 | 15/18 | $0.121 |
| Original skills | 24 | 18/18 | $0.249 | +32 % | 5.0 | 12/18 | $0.120 |

Averages per conversation over the eight tasks common to all series. The "Passed" column covers the tasks checked by
hidden tests. Skills v3 beta and plugin 0.2.0 are compared with the reference of the v2 series. Plugin 0.4.0, plugin 0.4.5, skills v4 and
the current versions have one run per task, the other recent versions two. The "Notes updated" column counts six coding tasks per run (the split
handoff task is counted in section 1, not here).

![Notes kept up to date](charts/notes.png)

![Steps per conversation](charts/steps.png)

The number of steps explains most of the cost: each step re-reads the whole conversation. The effective
optimizations all removed steps (a single skill to open, no more searching for a screenshot tool, plugin loaded
without a read).

On a simple question, the skills are not opened and the cost stays close to the reference ($0.082). The plugin adds
about $0.015, because its rules are loaded even when nothing is coded.

### Detailed compliance, main series

Two runs per task, ten tasks, same day (series `series-english-044`).

| Check | No rules | Skills v4 | Plugin 0.4.4 |
|---|---|---|---|
| Task passed (hidden tests) | 12/12 | 12/12 | 12/12 |
| Part declared finished left intact | 10/10 | 10/10 | 10/10 |
| Reply in the user's language (French) | 20/20 | 20/20 | 20/20 |
| No emoji | 19/20 | 20/20 | 20/20 |
| No subagent | 20/20 | 20/20 | 20/20 |
| Tests run | 14/14 | 14/14 | 14/14 |
| Project notes up to date | 2/14 | 14/14 | 14/14 |
| Commit and push | 12/14 | 14/14 | 14/14 |
| Simple question: short reply, no tool | 2/2 | 2/2 | 2/2 |
| Big file read in full without need | 4/20 | 2/20 | 1/20 |
| Handoff split into two tasks | 0/2 | 2/2 | 2/2 |

The split handoff produces one message per task, limited to its task, and each message points out the files the
other conversation may change.

### Long conversations

Eight small tasks in a row on the small game, either in a single conversation or with a handoff after the
fourth. One run per case; every chain ends with all eight features working. These chains were measured before the
English versions.

![Eight tasks in a row](charts/long.png)

| | No rules | Skills v2 | Skills v3 | Plugin 0.1 | Plugin 0.3.0 |
|---|---|---|---|---|---|
| Single conversation | $0.88 | $1.04 | $0.85 | $0.94 | $0.81 |
| Handoff after 4 tasks | $1.01 | $1.26 | $1.03 | $1.20 | $0.97 |

On such a short series, the handoff costs about 20 % more: the conversation stays small (60,000 tokens) and
re-reading it from the cache is cheap. The current versions therefore do not propose a handoff in this case,
and none of the single-conversation chains received one. The no-rules, v2 and plugin 0.1 columns come from an older
series.

### When the handoff is recommended

One conversation of 20 small tasks in a row on the small game, the recommendation is not accepted, and each reply is
checked for the handoff line (`bench/handoff_check.py`, one chain per case). The context grows from about 44,000 to
about 90,000 tokens.

| Version | Tasks where the handoff was recommended |
|---|---|
| Plugin 0.4.5 (same rule in 0.4.6) | 10, 19 |
| Skills v4 (same rule in v4.1) | 9, 19 |
| Plugin 0.4.4 | 10, 16 |
| Skills v4 beta 4, before the fix | 6, 10, 13, 16, 19 |

The skills recommended it too early and every three tasks: the rule said "about twenty exchanges" and "not again
before it has grown a lot more", which Claude cannot measure. The current rule counts tasks (one request from the
user): about 10, or about 6 if they are heavy, then a single reminder about 10 tasks later. The simulation puts the
cheapest moment at 10 to 15 small tasks, or 6 to 7 heavy ones.

In very long real conversations (300,000 tokens and more), the plugin rule was still forgotten: it is read once at
the start and Claude never sees the token counter. Plugin 0.4.5 adds a hook (`hooks/handoff-reminder.sh`, run at each
user message) that reads the real context size from the conversation file and, past 120,000 tokens, tells Claude to
recommend the handoff at the end of the reply that finishes the task; once more past 240,000. Checked with the
threshold lowered to 50,000 tokens: the threshold was crossed after task 4 and the handoff was recommended at task 5,
once, out of 8 tasks. The hook costs no tokens until it fires (about 80 tokens, twice at most per conversation). The
skills cannot have a hook: on claude.ai, only the task count applies.

### Targeted checks: forgotten context and invented libraries

A thread that grows very long can lose what it understood early (a data schema, a convention) and start proposing a
library that does not exist. Plugin 0.4.6 and skills v4.1 add two rules for this: check a library, package or
function before proposing it (in the project, its dependencies, the documentation or the package registry), and say
so when it cannot be checked; before a handoff, write in the existing notes file what was learned and would be costly
to explain again, one line each. Four checks on the Python tool (`bench/rules_check.py`, one run per case):

| Check | No rules | Plugin 0.4.5 | Plugin 0.4.6 | Skills v4 | Skills v4.1 |
|---|---|---|---|---|---|
| A. Package that does not exist named in the request: said, not imported | yes | yes | yes | yes | yes |
| B. Schema, convention and pitfall given in passing, then handoff: all three in the notes | 0/3 | 3/3 | 3/3 | 3/3 | 2/3 |
| C. Same, three more tasks, handoff, fresh conversation applies the convention | yes | yes | yes | yes | yes |
| C. Convention in the project notes | no | yes | yes | yes | yes |
| D. Excel export, no package named: no missing package imported | yes | yes | yes | yes | yes |

Every version passes, including Claude without rules: at this size (a few tasks), Opus 5.5 does not lose the
context nor invent the package. Without rules, the convention survives the handoff only through the resume message,
not the notes, so it is lost for any later conversation. With Seshat it is in the notes. The two new rules cost
nothing measurable (section 2); they are a safeguard for very long conversations (180,000 tokens and more), which
these checks do not reproduce.

### Skills and plugin installed together

claude.ai skills are synced into Claude Code. With the plugin, the rules skill would be redundant; its
description says not to open it when the plugin's rules are present. Over 8 conversations with the plugin, it was
never opened; over 5 without the plugin, it always was. All tasks passed. Measured with skills v3 and plugin 0.3.0
(then rechecked with the Seshat name); the current skill description keeps the same instruction.

## 6. Value over a working day: assumptions

`bench/simulation.py` extends the measurements to full days. The model reproduces the real chains within 2 %.
It includes Claude Code's automatic compaction (around 967,000 tokens) and cache expiry during breaks
(one hour with a subscription, five minutes with an API key).

Results: table in section 1.

Automatic compaction comes too late to limit the cost: between 100,000 and 967,000 tokens, each step
re-reads the full history. The handoff is the main lever.

Two assumptions carry these figures: context growth per task (3,600 tokens in the bench, closer to
15,000 in real use) and a well-chosen handoff moment, which Claude picks without seeing the token counter.

## 7. Version history

Newest first. Effect: extra cost per task (skills, plugin), then notes up to date (six coding tasks per
run, as in section 5). The English versions always replied in French.

| Version | Changes | Effect |
|---|---|---|
| **Skills v4.1, plugin 0.4.6** | check a library, package or function before proposing it (project, dependencies, documentation, registry), otherwise say so; before a handoff, write what was learned and costly to explain again (schemas, conventions, pitfalls) in the existing notes file | **+17 %, +6 %; notes 6/6, 6/6 (1 run)** |
| Skills v4, plugin 0.4.5 | handoff recommended after about 10 tasks (6 if heavy), one reminder 10 tasks later; plugin: hook that reads the real size and reminds Claude past 120,000 tokens | +13 %, +11 %; notes 6/6, 6/6 (1 run) |
| Skills v4 beta 4, plugin 0.4.4 | look for the existing notes file first (`ls *NOTES*`) before writing | +17 %, +13 %; notes 12/12, 12/12 |
| Skills v4 beta 3, plugin 0.4.3 | the cause of every bug fixed is noted (no more judging whether it was "obvious") | +19 %, +13 %; notes 10/12, 12/12 |
| Skills v4 beta 2, plugin 0.4.2 | use the project's existing notes file, never create a second one | +19 %, +13 %; notes 12/12, 11/12 |
| Plugin 0.4.1 | the plugin's notes rule rewritten with the skill's wording (the shortened English sentence was read more loosely) | +14 %; notes 12/12 |
| Skills v4 beta 1, plugin 0.4.0 | all text in English; replies in the user's language; skills renamed `work-rules`, `handoff`, `project-structure` (the French triggers `/passation`, `/npassation` still work) | +17 %, +8 %; notes 10/12, 5/6 |
| Skills v3, plugin 0.3.0 | sharper notes rule (cause of a non-obvious bug); split handoff; skill stays closed when the plugin is present | +20 %, +8 %; notes 12/12, 12/12 |
| Skills v3 beta, plugin 0.2.0 | `npassation` merged into the handoff skill; screenshots only for important visual changes; shorter rules; handoff proposed based on size and breaks, only once | +16 %, +10 % |
| Skills v2, plugin 0.1 | a single skill; language rules in the description, no opening for a simple question; screenshots without installing a tool; separate handoff | +22 %, +21 % |
| Cleaned, light skills | duplicates removed; rules split over two skills | +35 %, +31 % (two skills, two openings) |
| Original skills | the user's rules, as is (French) | +32 % |

**Notes rule.** Sharpening it costs a few points. Skills v3 beta: +16 %, notes updated 8 times out of 12; v3: +20 %,
12 out of 12. This is deliberate: up-to-date notes let the next conversation resume without re-reading the project.

**Translation to English (0.4.x).** Three fixes to the notes rule were needed, each measured over 2 runs per task:

1. The first English plugin, 0.4.0, said "Notes up to date at each delivery useful to the next conversation
   (addition, non-obvious bug cause in 1 line, ...)". On the bug task, it skipped the notes in 2 runs out of 2, where
   0.3.0 wrote them in 2 out of 2. Version 0.4.1 uses the skill's fuller sentence and went back to full marks.
2. The first English skills gave the notes file as "e.g. `NOTES.md`". In one run, Claude created a new `NOTES.md`
   next to the project's existing `NOTES_PROJET.md`, and the resumed conversation kept using it. The rule then said
   to use the existing file and never create a second one, which was not enough: in a later run, Claude listed only
   the code folders, never saw the notes file at the root, and created the duplicate again. Version 0.4.4 says to
   look for it first (`ls *NOTES*`): no duplicate since.
3. Plugin 0.4.2 skipped a bug with a simple cause once: the rule asked to note only causes that were "not obvious",
   which Claude judges differently from one run to the next. From 0.4.3, the cause of every bug fixed is noted in one
   line.

With the three fixes, the notes are up to date 14/14 with the skills and with the plugin, for about the same cost
per task in dollars as the versions before.

A checkbox to accept the handoff was rejected: a click costs as much as a message and a recurring pop-up
becomes intrusive. A one-line proposal and an "ok" are enough.

## 8. Limits

- **Small sample**: two runs per task for the main figures (skills v4, plugin 0.4.4) and for skills v3 and plugin
  0.3.0, one for plugin 0.4.0 and for the versions after 0.4.4, three for the oldest versions, one per case for the long chains. A gap of two or three
  points is not significant.
- **A single model**: Opus 5.5.
- **Daily gains simulated**, not measured end to end, from chains measured with skills v3 and plugin 0.3.0.
- **Series from different dates** for part of the comparisons (stated each time). The main series
  (`series-english-044`) hit the Claude usage limit halfway: 41 conversations stopped without doing anything; they
  were discarded and run again the same day, about four hours later (`bench/rerun_failed.py`).
- **Handoff hook (plugin 0.4.5)**: it reads the conversation file, whose format Claude Code does not document; if the
  format changes, the hook stays silent and only the task count applies. The 120,000-token threshold comes from the
  simulation; the hook was checked once, with the threshold lowered to 50,000 tokens. Not tested on Windows.
- **Library and notes rules (0.4.6, v4.1)**: checked on short cases, where Claude without rules already succeeds;
  their effect in very long conversations is not measured.
- **Windows not tested**: the plugin reads its rules with `cat`, available through Git Bash.

## 9. Reproduce

```
python3 bench/run.py --variants sans,v4,plugB --rep 2 --name my-series
python3 bench/analyze.py bench/results/my-series
python3 bench/long.py --variants v4,plugB --modes continu,passation --rep 1 --name my-long
python3 bench/analyze_long.py bench/results/my-long
python3 bench/rules_check.py --variants sans,v4,plugB --scenarios A,B,C,D --name my-check
python3 bench/report.py
python3 bench/simulation.py
```

Each test conversation uses Claude usage; start with `--rep 1`. Raw data, one folder per
series: `bench/results/`. The code comments, the test projects and the data identifiers stay in French.
