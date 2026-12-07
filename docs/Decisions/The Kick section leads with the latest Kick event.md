---
type: decision
status: accepted
date: 2026-12-06
tags:
  - decision
---

# The Kick section leads with the latest Kick event

## Context
The page had a standalone [[Futuras Promesas 4]] section (the case board) and a [[Kick section]] ("En vivo en Kick") whose showcase already featured the same edition with two posters. The team asked to remove the standalone section and rename the Kick section "Lo más reciente en Kick", with the most important recent Kick event in it.

## Decision
The Kick section is "Lo más reciente en Kick" / "Latest on Kick". Its lead is the latest edition in `data/kick.ts`: while that is Futuras Promesas 4, the full case board (moved in as a block, anchor `#futuras-promesas` kept) with the winner and "Ver la sesión completa" (the YouTube replay); for any newer edition, the two-poster showcase. Rejected: keeping both the showcase and the board (the same posters twice), and wiring FP4 into the section for good ("lo más reciente" has to follow the next event).

## Consequences
One section fewer on the page. The next Kick event goes at the top of `editions` in `data/kick.ts` and takes the lead automatically. The case board only shows for FP4; a future edition that wants a board needs its own data.
