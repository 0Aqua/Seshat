<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo/seshat-lockup-dark.png">
    <img alt="Seshat" src="docs/logo/seshat-lockup-light.png" width="440">
  </picture>
</h1>

Seshat gives Claude a working method: verify before announcing that a task is done, keep the project notes up to date,
deliver cleanly, and move to a fresh conversation when that becomes cheaper. A plugin for Claude Code, skills for
claude.ai, and a test bench that measures every claimed effect, costs included. Claude replies in your language.

[![MIT license](https://img.shields.io/badge/license-MIT-2ea44f)](LICENSE)
![Version](https://img.shields.io/badge/plugin-0.4.6-257de0)
![Language](https://img.shields.io/badge/replies-in%20your%20language-f47230)
![Measured](https://img.shields.io/badge/measured-636%20conversations-6b6b6b)

| Project notes up to date | Commit and push done | Cost of a long working day |
|---|---|---|
| **14/14** with Seshat, 2/14 without | **14/14** with Seshat, 12/14 without | **-46 % to -80 %** with handoffs |

Each task costs a little more (+13 % with the plugin, +17 % with the skills); a long day costs much less. Details in
[Results](#results) and in the full report: [English](docs/REPORT.md) ([PDF](docs/REPORT.pdf)) · [Français](docs/REPORT.fr.md) ([PDF](docs/REPORT.fr.pdf)).

> **Current versions measured.** Plugin 0.4.6 and skills v4.1 (rules in English, replies in the user's language).
> Main figures: last series with 2 runs per task (plugin 0.4.4, skills v4), same day as the no-rules reference. Each
> later version was checked with 1 run per task, with the same results (notes, commit, push, split handoff all
> passed). Details in the [report, section 7](docs/REPORT.md#7-version-history).

## Installation

**Claude Code**, once per computer:

```
/plugin marketplace add 0Aqua/seshat
/plugin install seshat@seshat
```

The plugin stays active in every conversation. To check, ask in a new conversation: "which rules did you receive at
startup?" The answer should quote the "Seshat work rules".

<details>
<summary>Cloud sessions (claude.ai/code)</summary>

Each session starts on a fresh machine. For one project, add a `.claude/settings.json` file to the repository:

```json
{
  "extraKnownMarketplaces": { "seshat": { "source": { "source": "github", "repo": "0Aqua/seshat" } } },
  "enabledPlugins": { "seshat@seshat": true }
}
```

For every session of an environment, put these two lines in its setup script instead:

```
claude plugin marketplace add 0Aqua/seshat || true
claude plugin marketplace update seshat || true
claude plugin install seshat@seshat || true
claude plugin update seshat@seshat --scope user || true
```

The two `update` lines matter when the environment keeps its machine between sessions: without them, it stays on the
version first installed.

</details>

<details>
<summary>claude.ai chat (skills)</summary>

The chat does not accept plugins. Zip each of the three folders of [`skills-claude-ai/v4/`](skills-claude-ai/v4)
separately (`work-rules`, `handoff`, `project-structure`) and upload them in the Skills section of the claude.ai
settings. Remove older Seshat skills first, so the rules are not loaded twice.

Skills are synced into Claude Code. With the plugin installed, the rules skill stays closed: the rules are already
given (checked: never opened over 8 conversations with the plugin, always opened without it).

</details>

## How it works

At the start of every conversation, the plugin gives Claude a short rules text (about 4,200 characters), without any
extra reading step.

| Area | Rules |
|---|---|
| Communication | the user's language, plain and short, no emoji, a question only when truly blocked |
| Saving | targeted search in big files, no subagents, screenshots only for a visual change |
| Before coding | read `CLAUDE.md`, finished parts untouchable, references followed exactly, a library or function used only once checked to exist |
| Verification | tests run, real cause of a bug, exact account of what is tested or not |
| Delivery | commit and push, project notes up to date, never force-push |

The **handoff** closes a conversation cleanly (tests, notes, commit, push) and prepares the next one. Before it,
Claude writes in the existing notes file what the conversation learned and would be costly to explain again (data
schemas, conventions, pitfalls), one line each, and the resume message points to these notes:

| Command | Effect |
|---|---|
| `/handoff` (or `/passation`) | close, then a resume message for the next conversation |
| `/nhandoff` (or `/npassation`) | close, then a complete message for a conversation that knows nothing about the project |
| "handoff in 2" ("passation en 2") | a single close, then one message per task when the work splits in two |

Claude proposes the handoff by itself, in one line, when the conversation has become big (about 10 tasks, fewer if
they are heavy) and the current task is delivered; if you go on without answering, it reminds you once, about 10
tasks later. With the plugin, a small hook also reads the real size of the conversation and reminds Claude past
120,000 tokens, so the proposal is not forgotten in very long conversations. An "ok" is enough to start it. On a few
small tasks it does not propose one: it would cost more than it saves.

The `project-structure` skill completes the set: it describes how to organize a project so that a fresh conversation
understands it while reading little.

## Results

Every version is compared with Claude without rules, on the same tasks and the same day (Claude Code, Opus 5.5, cost
computed at public pricing). Full details: [report](docs/REPORT.md).

### Better work, on every task

| Check (2 runs per task) | No rules | Plugin 0.4.4 | Skills v4 |
|---|---|---|---|
| Project notes up to date after the task | 2/14 | **14/14** | **14/14** |
| Commit and push done | 12/14 | **14/14** | **14/14** |
| Handoff split into two tasks done correctly | 0/2 | **2/2** | **2/2** |
| Big file read in full without need (fewer is better) | 4/20 | **1/20** | 2/20 |
| Reply in the user's language (French) | 20/20 | 20/20 | 20/20 |
| Tasks passed (hidden tests) | 12/12 | 12/12 | 12/12 |

Up-to-date notes are what let the next conversation pick up the project without re-reading it. Plugin 0.4.6 and
skills v4.1, checked with 1 run per task, pass every check of this table as well.

Two targeted checks (`bench/rules_check.py`) cover what a long conversation tends to lose: a data schema and a
convention given early, three more tasks, a handoff, then a fresh conversation that must follow the convention without
being told again; and a request that names a package that does not exist. Plugin 0.4.6 and skills v4.1 pass both,
keeping the convention in the project notes. Claude without rules passes them too at this size (it carries the
convention in the resume message instead of the notes): these two rules are a safeguard for very long conversations,
which this check does not reproduce.

### Lower cost over a working day

The cost of a conversation grows with its history, re-read at every step. A handoff at the right moment restarts
from a light context:

| Working day (simulated) | No rules, one conversation | Plugin | Skills |
|---|---|---|---|
| 30 tasks, API key (5-minute cache) | $40.03 | **$8.11 (-80 %)** | $8.45 (-79 %) |
| 60 tasks, 3 breaks | $35.03 | **$8.76 (-75 %)** | $9.07 (-74 %) |
| 30 tasks, 2 breaks of more than an hour | $10.99 | **$4.42 (-60 %)** | $4.56 (-58 %) |
| 30 realistic tasks (context +15,000 tokens each) | $7.30 | **$3.93 (-46 %)** | $4.08 (-44 %) |
| 30 small tasks | $3.85 | **$3.18 (-17 %)** | $3.31 (-14 %) |
| 8 small tasks | $0.86 | **$0.82 (-4 %)** | $0.86 (+1 %) |

These days are simulated by [`bench/simulation.py`](bench/simulation.py), fitted on real chains of 8 tasks (gap of
2 % at most), measured with plugin 0.3.0 and skills v3 (same rules in French, before the later fixes to the notes
rule; about the same cost per task in dollars as the current versions). They assume the handoff is done at the right moment.

### What it costs

| | No rules | Plugin 0.4.4 | Skills v4 |
|---|---|---|---|
| Average cost of one short task | $0.157 | $0.178 (+13 %) | $0.183 (+17 %) |
| Simple question | $0.082 | $0.097 | $0.085 |

- **Each task costs a little more.** Claude verifies and takes notes, which adds a few steps, and each step re-reads
  the whole conversation. The plugin costs less than the skills because it loads the rules without an extra reading
  step.
- **A short day costs about the same** (last row of the day table). The conversation stays small and cheap to
  re-read, so a handoff would not pay off, and Seshat does not propose one.
- **A long day costs much less**: that is where the handoff pays off.
- **The current versions cost the same.** Plugin 0.4.6 and skills v4.1, 1 run per task: +6 % and +17 %
  ($0.171 and $0.187 per task), within the noise of a single run.

![Extra cost of each version](docs/charts/extra-cost.png)

The full report details every measured version, the method and the results per task:
[English](docs/REPORT.md) ([PDF](docs/REPORT.pdf)) · [Français](docs/REPORT.fr.md) ([PDF](docs/REPORT.fr.pdf)).

## Limits

- Two runs per task for the main figures (plugin 0.4.4, skills v4), one for the later versions and for the long
  chains. A gap of two or three points is not significant.
- The two newest rules (check a library or function before using it; before a handoff, write what was learned in the
  notes) are checked on short cases, where Claude without rules already succeeds; their effect in very long
  conversations is not measured.
- A single model measured, Opus 5.5.
- Daily gains are simulated, not measured end to end, from chains measured with plugin 0.3.0 and skills v3. Claude
  judges the handoff moment without seeing the token counter; the simulation assumes it judges well.
- The plugin adds about $0.015 to a simple question: its rules are loaded even when nothing is coded.
- The handoff hook reads the conversation file, whose format is not documented by Claude Code; if it changes, the hook
  stays silent and Claude falls back on counting tasks. Checked once, with a lowered threshold.
- The plugin reads its rules with `cat` and runs its hook with `sh`, available on Windows through Git Bash. Not tested
  on Windows.

## Method

[`bench/`](bench) runs real Claude Code conversations, each in a fresh copy of a project: a small game, a Python tool
and a 5,600-line game. Ten precise tasks cover adding a function, fixing a bug, a simple question, the handoff,
resuming, and the split handoff. Hidden tests and scripts check every result (working code, notes, commit, push,
reply language, emoji). No external connector is active during the tests. The task prompts are in French, as written
by the user the rules were first made for. Raw data, one folder per series, is published in
[`bench/results/`](bench/results). Inside the bench, file and folder names are in English; the code comments, the
test projects and the data identifiers (`sans` = no rules, `plugB` = plugin, task names) stay in French.

Reproduce a measurement (each conversation uses Claude usage, about $0.10 to $0.40):

```
python3 bench/run.py --variants sans,v4,plugB --rep 1 --name my-series
python3 bench/analyze.py bench/results/my-series
python3 bench/long.py --variants sans,plugB --modes continu,passation --rep 1 --name my-long
python3 bench/analyze_long.py bench/results/my-long
python3 bench/rules_check.py --variants sans,v4,plugB --scenarios A,B,C,D --name my-check
python3 bench/report.py
python3 bench/simulation.py
```

(`sans` = no rules, `plugB` = the plugin, `continu` = single conversation, `passation` = handoff.)

## Repository layout

| Path | Content |
|---|---|
| [`plugins/seshat/`](plugins/seshat) | Claude Code plugin: rules, startup hook, commands, skills |
| [`skills-claude-ai/v4/`](skills-claude-ai/v4) | skills for claude.ai (current version: v4.1); `v2/` and `v3/` (French, measured) are kept for comparison |
| [`bench/`](bench) | test bench: runs, analysis, charts, simulation |
| [`docs/`](docs) | full report (English and French) and charts |
| [`docs/logo/`](docs/logo) | logo (SVG, PNG, social preview) and the script that draws it |
| [`ANALYSIS.md`](ANALYSIS.md) | analysis log, version by version |
| `CLAUDE.md`, `NOTES.md` | the maintainer's working notes (in French) |

## Name

Seshat is the Egyptian goddess of writing, archives and measurement: the notes that keep a project's memory, the
handoff that passes it on, and the bench that measures. The logo is her seven-pointed star, drawn as one continuous
woven line: the thread of the work carried from one conversation to the next.

## License

[MIT](LICENSE).
