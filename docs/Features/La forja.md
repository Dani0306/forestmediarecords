---
type: feature
status: built
date: 2026-10-05
code: "lib/dictionary.ts"
tags:
  - feature
related:
  - "[[Visual direction - forge world]]"
---

# La forja

> [!note] Retired 2026-12-06
> The "Así se forja una carrera" section (components/ForgeProcess.tsx, `#forja`, its footer link) was removed at the team's request to shorten the page: general text with no artists, dates or links, while the [[Hero]] line and the [[Demo form]] carry the same message. The `forge` copy stays in `lib/dictionary.ts` because the [[Chat assistant]] answers "how do you work with artists" from its six steps. See [[Lo nuevo and La forja leave the page]]. The component is in git history.

**Code:** components/ForgeProcess.tsx (removed 2026-12-06, in git history)

## What it does
"Así se forja una carrera": six music-career steps (2026-10-06, replacing the metal metaphor): Identidad, Producción, Lanzamiento, Derechos, Audiencia, Escenario, each with a mono tag line (e.g. "Autoría · regalías · contratos") and a short body. The row in the middle of the viewport heats up. Copy in `lib/dictionary.ts` → `forge.steps` (`name`, `tag`, `body`).

## Open issues
- [ ] Confirm the six steps match how Forest works (e.g. whether it handles distribution and song registration itself)

## Decisions
[[Visual direction - forge world]]
