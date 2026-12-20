---
type: decision
status: accepted
date: 2026-12-19
tags:
  - decision
---

# Home led by two actions, no permanent Kick content

## Context
The home had 13 sections (about 27 phone screens), and "send your music" and "book the studio", what the label most wants visitors to do, sat far down the page. Part of the page was permanent Kick content.

## Decision
- **Order**: [[Hero]], [[Demo form]], [[Studio]], [[Agenda]] (only with an upcoming event), [[Joya oculta]], [[Artists]] (each with their top 3 songs), then two folded rows: [[Team]] and [[Support]]. The footer carries the social links.
- **Both actions always in view**: header buttons from 1024px, a fixed bar below that (`components/QuickActions.tsx`).
- **No permanent Kick content**. A stream is promoted as a temporary `main: true` event (how-to in `data/events.ts`) and leaves when it ends.
- Rejected: the actions inside the hero (the team wants it minimal), and separate pages for Team and Support (Daniel's call).

## Consequences
Replaces the page order in [[Sections are compacted to what visitors act on]]; its compact layouts for Studio and Support stay. [[Kick section]], [[Streamers]], [[Trending]], [[Follow us]] and the Top songs section left the code; git has them. `data/kick.ts` and `data/cantina.ts` stay as records. Pending with Daniel: whether the Kick agreement needs a visible credit ([[Open questions]]).
