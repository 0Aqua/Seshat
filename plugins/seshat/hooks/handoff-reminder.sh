#!/bin/sh
# Seshat: handoff reminder (UserPromptSubmit hook).
# Claude cannot see the token counter, and a rule read at the start of a long conversation is easily forgotten.
# This hook reads the real context size from the conversation transcript (last model call: input + cache tokens).
# Past a threshold it asks Claude to recommend a handoff: once at the threshold, once more at twice the threshold.
# Threshold: SESHAT_HANDOFF_TOKENS (default 120000). Needs only sh, sed, grep, tail (Git Bash on Windows).

entree=$(cat)
transcript=$(printf '%s' "$entree" | sed -n 's/.*"transcript_path" *: *"\([^"]*\)".*/\1/p')
session=$(printf '%s' "$entree" | sed -n 's/.*"session_id" *: *"\([^"]*\)".*/\1/p')
[ -n "$transcript" ] && [ -f "$transcript" ] || exit 0

usage=$(tail -c 400000 "$transcript" | grep -o '"usage":{[^}]*}' | tail -n 1)
champ() { printf '%s' "$usage" | grep -o "\"$1\":[0-9]*" | head -n 1 | grep -o '[0-9]*$'; }
a=$(champ input_tokens); b=$(champ cache_read_input_tokens); c=$(champ cache_creation_input_tokens)
contexte=$(( ${a:-0} + ${b:-0} + ${c:-0} ))

seuil=${SESHAT_HANDOFF_TOKENS:-120000}
etat="${TMPDIR:-/tmp}/seshat-handoff-${session:-unknown}"
niveau=$(cat "$etat" 2>/dev/null || echo 0)

if [ "$contexte" -ge $((seuil * 2)) ] && [ "$niveau" -lt 2 ]; then
  echo 2 > "$etat"
elif [ "$contexte" -ge "$seuil" ] && [ "$niveau" -lt 1 ]; then
  echo 1 > "$etat"
else
  exit 0
fi

echo "Seshat: this conversation is big (about $((contexte / 1000))k tokens re-read at every step). At the end of the reply that finishes the current task (this one if it finishes now), add the single handoff line in the user's language: \"Long conversation: handoff recommended (reply ok).\" (French: « Conversation longue : passation conseillée (réponds ok). »)."
exit 0
