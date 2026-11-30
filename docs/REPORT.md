# Seshat: measurement report

November 2026 · Claude Code, Opus 5.5 model, public pricing · 295 short conversations, 10 chains of 8 tasks.
French version: [REPORT.fr.md](REPORT.fr.md).

## Summary

Seshat is a set of work rules for Claude, shipped as a Claude Code plugin and as claude.ai skills. Claude replies in
the user's language. The figures below were measured with the French versions (plugin 0.3.0, skills v3); the English
versions (plugin 0.4.0, skills v4) carry the same rules and are still to be measured. This report compares every version with Claude without rules, on the same tasks and the same day.

Three main results:

1. **The rules are followed systematically.** With the current versions, project notes are up to date after
   14 tasks out of 14, versus 4 out of 14 without rules; commit and push are done 14 times out of 14, versus 12. No
   task fails, in any version.
2. **The extra cost on a short task went down from 32 % to 8 % for the plugin** (0.3.0) and to 20 % for the
   skills (v3). The plugin is cheaper because it loads the rules without an extra reading step.
3. **The extra cost is paid back only once the conversation gets long.** The rules (checks, notes, commits) cost
   extra on every task; the handoff saves money only when the history has grown. Simulation fitted on the
   measurements (skills v3 / plugin 0.3.0, compared with a single conversation without rules):

   | Day | Result |
   |---|---|
   | 8 small tasks | about break-even: +1 % / -4 %; no handoff is proposed, correctly |
   | 30 small tasks | -14 % / -17 % |
   | 30 realistic tasks (context +15,000 tokens each) | -44 % / -46 % |
   | same, with 2 breaks of more than an hour | -58 % / -60 % |
   | 60 tasks, 3 breaks | -74 % / -75 % |

## How to read the figures

Two kinds of figures appear in this report; they answer different questions.

| Figure | What it measures | When it applies |
|---|---|---|
| **Extra cost** (+8 % plugin, +20 % skills) | one task, with Seshat vs. without rules, same day | on every task: checks, notes and commits add a few steps |
| **Daily saving** (break-even to -75 %) | a whole simulated day: Seshat with handoffs vs. one single conversation without rules | only once the conversation has grown: the saving comes from the handoff |

In short: on a short session Seshat costs about the same or slightly more, for better work (notes, commits, tests).
On a long session it costs less. Seshat only proposes a handoff when the conversation is big, so it does not
propose one when it would not pay off.

## Scope

Seshat asks Claude to communicate simply, to avoid useless reads, to verify before announcing that a task is done,
to deliver cleanly (notes, commit, push) and to propose a **handoff**: close the conversation and open a fresh one
when the history becomes expensive.

| | Claude Code plugin | claude.ai skills |
|---|---|---|
| Environment | Claude Code (terminal, app, web) | claude.ai chat |
| Rule loading | automatic, at startup | Claude opens the skill before working on a project |
| Extra cost on a short task | +8 % | +20 % |
| Source of the gap | no reading step | opening adds a step, which re-reads the whole conversation |

## Method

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

## Results

### Cost and compliance, all versions

![Extra cost per version](charts/extra-cost.png)

| Version | Conv. | Passed | Mean cost | Extra cost | Steps | Notes updated | Simple question |
|---|---|---|---|---|---|---|---|
| Original skills | 24 | 18/18 | $0.249 | +32 % | 5.0 | 12/18 | $0.120 |
| Cleaned skills | 24 | 18/18 | $0.254 | +35 % | 5.2 | 15/18 | $0.121 |
| Light skills | 24 | 18/18 | $0.248 | +31 % | 5.8 | 13/18 | $0.107 |
| Skills v2 | 24 | 18/18 | $0.194 | +22 % | 5.3 | 14/18 | $0.087 |
| Skills v3 beta | 16 | 12/12 | $0.184 | +16 % | 4.7 | 8/12 | $0.085 |
| **Skills v3** | 16 | 12/12 | $0.190 | +20 % | 5.1 | 12/12 | $0.086 |
| Plugin 0.1 | 24 | 18/18 | $0.192 | +21 % | 5.0 | 15/18 | $0.098 |
| Plugin 0.2.0 | 16 | 12/12 | $0.174 | +10 % | 4.2 | 10/12 | $0.101 |
| **Plugin 0.3.0** | 16 | 12/12 | $0.171 | +8 % | 4.1 | 12/12 | $0.097 |
<!-- LIGNES-ANGLAIS: rows for skills v4 and plugin 0.4.0 go here -->

Averages per conversation over the eight tasks common to all series. The "Passed" column covers the tasks checked by
hidden tests. Skills v3 beta and plugin 0.2.0 are compared with the reference of the v2 series.

![Notes kept up to date](charts/notes.png)

![Steps per conversation](charts/steps.png)

The number of steps explains most of the cost: each step re-reads the whole conversation. The effective
optimizations all removed steps (a single skill to open, no more searching for a screenshot tool, plugin loaded
without a read).

On a simple question, skills v3 are not opened and the cost matches the reference ($0.082). The plugin adds about
$0.015, because its rules are loaded even when nothing is coded.

### Detailed compliance, final series

Two runs per task, ten tasks, same day.

| Check | No rules | Skills v3 | Plugin 0.3.0 |
|---|---|---|---|
| Task passed (hidden tests) | 12/12 | 12/12 | 12/12 |
| Part declared finished left intact | 10/10 | 10/10 | 10/10 |
| Reply in the user's language (French) | 20/20 | 20/20 | 20/20 |
| No emoji | 20/20 | 20/20 | 20/20 |
| No subagent | 20/20 | 20/20 | 20/20 |
| Tests run | 14/14 | 14/14 | 14/14 |
| Project notes up to date | 4/14 | 14/14 | 14/14 |
| Commit and push | 12/14 | 14/14 | 14/14 |
| Simple question: short reply, no tool | 2/2 | 2/2 | 2/2 |
| Big file read in full without need | 3/20 | 1/20 | 0/20 |
| Handoff split into two tasks | 0/2 | 2/2 | 2/2 |

The split handoff produces one message per task, limited to its task, and each message points out the files the
other conversation may change.

### Long conversations

Eight small tasks in a row on the small game, either in a single conversation or with a handoff after the
fourth. One run per case; every chain ends with all eight features working.

![Eight tasks in a row](charts/long.png)

| | No rules | Skills v2 | Skills v3 | Plugin 0.1 | Plugin 0.3.0 |
|---|---|---|---|---|---|
| Single conversation | $0.88 | $1.04 | $0.85 | $0.94 | $0.81 |
| Handoff after 4 tasks | $1.01 | $1.26 | $1.03 | $1.20 | $0.97 |

On such a short series, the handoff costs about 20 % more: the conversation stays small (60,000 tokens) and
re-reading it from the cache is cheap. The current versions therefore do not propose a handoff in this case,
and none of the single-conversation chains received one. The no-rules, v2 and plugin 0.1 columns come from an older
series.

### Skills and plugin installed together

claude.ai skills are synced into Claude Code. With the plugin, the rules skill would be redundant; its
description says not to open it when the plugin's rules are present. Over 8 conversations with the plugin, it was
never opened; over 5 without the plugin, it always was. All tasks passed.

<!-- SECTION-ANGLAIS: results of the v4 / plugin 0.4.0 series go here -->

## Value over a working day

`bench/simulation.py` extends the measurements to full days. The model reproduces the real chains within 2 %.
It includes Claude Code's automatic compaction (around 967,000 tokens) and cache expiry during breaks
(one hour with a subscription, five minutes with an API key).

| Day | No rules, one conversation | Skills v3 | Diff. | Plugin 0.3.0 | Diff. |
|---|---|---|---|---|---|
| 8 small tasks | $0.86 | $0.86 | +1 % | $0.82 | -4 % |
| 30 small tasks | $3.85 | $3.31 | -14 % | $3.18 | -17 % |
| 30 tasks, +15,000 tokens each | $7.30 | $4.08 | -44 % | $3.93 | -46 % |
| same, 2 breaks of more than an hour | $10.99 | $4.56 | -58 % | $4.42 | -60 % |
| 60 tasks, 3 breaks | $35.03 | $9.07 | -74 % | $8.76 | -75 % |
| 30 tasks, API key (5-minute cache) | $40.03 | $8.45 | -79 % | $8.11 | -80 % |

Automatic compaction comes too late to limit the cost: between 100,000 and 967,000 tokens, each step
re-reads the full history. The handoff is the main lever.

Two assumptions carry these figures: context growth per task (3,600 tokens in the bench, closer to
15,000 in real use) and a well-chosen handoff moment, which Claude picks without seeing the token counter.

## Version history

| Version | Changes | Effect |
|---|---|---|
| Original skills | the user's rules, as is | +32 % |
| Cleaned, light skills | duplicates removed; rules split over two skills | +35 %, +31 %; two skills mean two openings |
| Skills v2, plugin 0.1 | a single skill; language rules in the description, no opening for a simple question; screenshots without installing a tool; separate handoff | +22 %, +21 % |
| Skills v3 beta, plugin 0.2.0 | `npassation` merged into the handoff skill; screenshots only for important visual changes; shorter rules; handoff proposed based on size and breaks, only once | +16 %, +10 % |
| **Skills v3, plugin 0.3.0** | sharper notes rule (cause of a non-obvious bug); split handoff; skill stays closed when the plugin is present | **+20 %, +8 %**; notes updated 14/14 |
| **Skills v4, plugin 0.4.0** | all text in English; replies in the user's language; skills renamed `work-rules`, `handoff`, `project-structure` (the French triggers `/passation`, `/npassation` still work) | to be measured (short series planned) |

Sharpening the notes rule costs about four points on the skills (v3 beta: +16 %, notes updated 8 times
out of 12; v3: +20 %, 12 out of 12). This is deliberate: up-to-date notes let the next conversation
resume without re-reading the project.

A checkbox to accept the handoff was rejected: a click costs as much as a message and a recurring pop-up
becomes intrusive. A one-line proposal and an "ok" are enough.

## Limits

- **Small sample**: two runs per task for v3 and plugin 0.3.0, three for the old
  ones, one per case for the long chains. A gap of two or three points is not significant.
- **A single model**: Opus 5.5.
- **Daily gains simulated**, not measured end to end.
- **Series from different dates** for part of the comparisons (stated each time).
- **Windows not tested**: the plugin reads its rules with `cat`, available through Git Bash.

## Reproduce

```
python3 bench/run.py --variants sans,v4,plugB --rep 2 --name my-series
python3 bench/analyze.py bench/results/my-series
python3 bench/long.py --variants v4,plugB --modes continu,passation --rep 1 --name my-long
python3 bench/analyze_long.py bench/results/my-long
python3 bench/report.py
python3 bench/simulation.py
```

Each test conversation uses Claude usage; start with `--rep 1`. Raw data, one folder per
series: `bench/results/`. The code comments, the test projects and the data identifiers stay in French.
