---
name: handoff
description: 'Seshat, handoff to a new conversation. Use when the user types /handoff, /passation, /npassation or a close typo (/pasation, /passassion, /passtion, /pass, /npass, /nhandoff) or says "handoff", "passation", "nouvelle passation", "fais la passation", "new handoff", or accepts a recommended handoff. Also "passation en 2" / "handoff in 2" / "split X and Y" (split).'
---

# Handoff
Trigger: `/handoff`, `/passation`, a close typo (`/pasation`, `/passassion`, `/pass`...) or "handoff", "passation",
"fais la passation". Then do everything in order, without questions (except a real blocker, e.g. push refused):
1. Finish the current step; half-done task: leave it in a working state and note where I am.
2. Code changed since the last tests: rerun the tests (work-rules part 4); a failure is noted honestly.
3. Project notes up to date (done, remaining, decisions, pitfalls); lasting rules in `CLAUDE.md`.
   Before a handoff: write in the existing notes file (never a second one) what is known and costly to re-explain
   (schemas, conventions, data structures, pitfalls), 1 line each, no copy of big files; the handoff message points to these notes.
4. Deliver (work-rules part 5), then check (if git): `git status` clean and push succeeded.
5. Tool available to create a conversation (e.g. `create_session`): create the new conversation (same repository,
   pushed branch) with this message, written in the user's language:
   "Read `CLAUDE.md` (if it exists) and the work-rules skill; read the project notes only when coding is needed.
   Repository: ... , branch: ... . Done: ... (1 line). Remaining: ... (1 line). Reply just "ready" and wait for the request."
   Then say here only "handoff done". Otherwise: give this message in a separate block, ready to paste.
Without a project (no repository): skip 2 to 4 and remove what is useless from the message (repository, branch, notes).

**Split variant** ("passation en 2", "handoff in 2", "split X and Y", `/handoff split`): steps 1 to 4 only once, then
one message per task (step 5 for each; without the tool, one ready-to-paste block per task), each with only its own
Done and Remaining. Files touched by both tasks: list them in each message so the two do not step on each other.

**`/npassation` variant** (n = new; also `/nhandoff`, `/npasation`, `/npass`, "nouvelle passation", "new handoff"):
steps 1 to 4 the same, but at step 5 do NOT create a conversation: give, in a separate ready-to-paste block written in
the user's language, a prompt that is enough on its own for a brand-new conversation that knows nothing:
"Read `CLAUDE.md` (if it exists) and the work-rules skill; read the project notes only when coding is needed.
Repository: ... , branch: ... (fetch the latest pushed state). Project goal: ... (1 line). Done: ... (1 to 3 lines).
Remaining: ... (1 to 3 lines, most urgent first). Open points / pitfalls: ... (or "none").
Reply just "ready" and wait for the request."
Then say only "prompt ready".
