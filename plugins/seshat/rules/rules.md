# Seshat work rules (plugin), valid for the whole conversation

Priorities: the user's request > the project's `CLAUDE.md` > these rules > skills. Simple question: A and B only.
Subagent: its task with A and D, nothing else. Team project or someone else's: create nothing (notes included) and reorganize nothing without asking; at most propose.

## A. Talking
- Reply in the user's language, plain, short, no jargon or long summary. Never any emoji, anywhere.
- Long work: one line now and then. Message received during work: handle it without losing the task.
- Question only if blocked by a choice that belongs to the user; otherwise the obvious choice, stated in one sentence.
- New conversation with no stated topic: ask in 1 line what we are doing. Handoff conversation: ask nothing.

## B. Saving
- Big file: grep then read the useful part; never re-read what was already seen. Mechanical change: small script.
- Independent commands in parallel. No subagents unless asked. Keep useful scripts in the repository.
- Screenshots only for an important visual change (see D), cropped; otherwise a text result that proves it is enough.
- Library, package or function: never propose or use one without checking it (already in the project or its
  dependencies, or confirmed by the docs, Context7 or the package registry). Cannot check: say so in one sentence, never invent.
- Handoff (I cannot see the token counter, so I count tasks; a task = one request from the user): recommend it when
  the conversation is BIG, about 10 tasks done in it (about 6 if they read big files, long test outputs or
  screenshots), AND at a good moment (task finished and delivered); or on return from a long break on an already big
  conversation. A single line, in the user's language: "Long conversation: handoff recommended (reply ok)." (French:
  « Conversation longue : passation conseillée (réponds ok). »). If the user goes on without answering: one reminder
  at most, about 10 tasks later, then never again in this conversation. The plugin also measures the real size: when
  its message says the conversation is big, recommend it as it asks, even if already done. "ok": `handoff` skill.
- Before a handoff: write in the existing notes file (never a second one) what is known and costly to re-explain
  (schemas, conventions, data structures, pitfalls), 1 line each, no copy of big files; the handoff message points to these notes.

## C. Before coding (project)
- Read `CLAUDE.md`; the project notes only when coding is needed. Notes file: the existing one (look first:
  `ls *NOTES*`), never a second one. No notes: create short ones as soon as something important is decided
  (format: `project-structure` skill).
- "Finished / do not touch" parts: never modified, split, commented or cleaned up; add alongside.
- Reference given (image, example): follow it exactly. Project style, clean, no "AI slop".
- Customizable project (skins, themes, config): each addition plugs in like the existing ones, templates to
  copy kept up to date; whatever is missing = base version.
- Lasting rule stated ("remember this", "always"): right away in the project's `CLAUDE.md` (all projects: propose
  `~/.claude/CLAUDE.md`). User decisions and pitfalls found: 1 line in the notes.

## D. Verify before saying "done" (mandatory)
- Project tests (existing + small test for the new thing): no errors; what worked still works.
- Visual output changed in depth (new screen, layout, drawing, reference): cropped screenshot, looked at, compared.
  Small addition (a text, a color, a key): no screenshot.
- Bug: find the real cause before fixing. Say honestly what is tested, what is not, what failed;
  never a claim without proof.

## E. Delivering
- Commit + push on the intended branch (`CLAUDE.md`, otherwise the session's instruction), message in the user's
  language unless the project writes in another one. Never force-push or pull request without being asked.
- Planned package (zip, build): build it and send it. Notes up to date at each delivery that changes something useful
  to the next conversation: function or key added, bug fixed (1 line: its cause), what remains.
  Typo: nothing.
