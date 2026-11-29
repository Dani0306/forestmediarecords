---
type: feature
status: built
date: 2026-11-29
code: "components/Team.tsx"
tags:
  - feature
related:
  - "[[Artists]]"
  - "[[Streamers]]"
  - "[[Navigation and footer]]"
  - "[[Chat assistant]]"
---

# Team

**Code:** `components/Team.tsx`, `data/team.ts`, copy in `team` (`lib/dictionary.ts`), styles under "Team" in `app/globals.css`. Prompt: `prompts/005-team-section.md`.

## What it does
"Nuestro equipo" / "Our team", anchor `#equipo`, the last section of the page (after [[Follow us]], before the footer). It lists everyone on the team with name, position and bio, with no photos. Each person has a **touchmark**: their initials struck into a square die, cold at rest, which heats while the row is hovered, focused or open. Founders (`lead: true`) get a full steel plate with their facts (born, hometown, raised in, areas) and a "Leer biografía completa" toggle. Everyone else is a rule-separated row grouped by area (Dirección, Artistas, Producción musical, Streaming, Desarrollo), and a row opens its bio inline (one at a time). An area with nobody in it is hidden; a person without a bio shows "Biografía muy pronto" and doesn't open.

Members today (9): Juan Maldonado López, "Forest" (Fundador y CEO, lead plate); Lentino, RS el Italiano, Leykan, Lowkey (Artistas); Nikosan (Producción musical); LeoLugoLive, Trianiss (Streaming); Daniel Colorado (Desarrollo, no bio yet).

- Artists and streamers are **references**: their role and bio come from `data/artists.ts` / `data/streamers.ts` ([[Team members reference artists and streamers]]). Juan is the only `from: "own"` entry. The developer reads `site.credits`.
- Motion: each touchmark is struck in as it scrolls into view (1.35 → 1 with a rebound, a glow edge flash). The bio opens with a `grid-template-rows` transition. All of it is off under reduced motion.
- The footer links to it ("Equipo"); there is no main-nav entry, by request (low priority).
- The [[Chat assistant]] knows the team (`teamInfo()` in `lib/assistantContext.ts`), including Juan's full bio.

## Open issues
- [ ] Daniel Colorado's bio (and an ES version of his role, if wanted)
- [ ] Co-founders and the rest of the team: names, positions, bios
- [ ] Confirm the streamers belong on the team list

## Decisions
- [[Team members reference artists and streamers]]
