---
type: decision
status: accepted
date: 2026-12-06
tags:
  - decision
---

# Lo nuevo and La forja leave the page

## Context
The home page had grown to 17 sections. The team asked to remove the ones that add least, judged by what they hold and where they sit (there is no per-section visitor data: Vercel Analytics counts page views only).

## Decision
Remove [[Releases]] ("Lo nuevo") and [[La forja]] ("Así se forja una carrera") from the page, the menu and the footer. Keep [[Follow us]] ("Síguenos"), which was also proposed, at the team's request.
- "Lo nuevo" held one song, F.M.R, already shown in [[Trending]] with its Spotify button, in the third slot of the page.
- "Así se forja una carrera" was general text with no artists, dates or links; the [[Hero]] line and the [[Demo form]] carry its message.

## Consequences
- The page has 15 sections.
- `data/releases.ts` stays ([[Hero]] takeover, [[Trending]], [[Chat assistant]]); the hero's "new music" pill and shortcut point to `#tendencia`.
- The `forge` dictionary copy stays for the [[Chat assistant]].
- Both components are in git history if a section is wanted back.
