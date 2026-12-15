# 015 · FMR Club hero, made of type

**Date:** 2026-12-15 · **Branch:** `feat/fmr-club-type-hero` · **Status:** built

## Goal
FMR Club gets its own hero with no images and no video: the name set huge on a hot ground, the countdown, the date, the place and the line-up, all live HTML.

## Docs read
- `.claude/skills/design-taste-frontend/`: `SKILL.md`, `references/layout-v4.md` (the hero, type), `copy.md`, `motion.md`.
- `DESIGN.md`: heat is state; stencil for display, mono for every number; reduced motion.

## Code inspected
- `components/Hero.tsx`: `VideoEventTakeover` (built today, poster over video), `BigCountdown`, `dayKey`, the hero's priority order.
- `data/events.ts`: `khora-perreo` with `heroVideo`, `guests`, `address`.
- `app/globals.css`: tokens, `[data-heat]`, `--hero` view timeline.

## Decisions and assumptions
- **Decision:** the ground itself is hot. The first screen is a flat plate in the event's heat colour with black stencil type; under it a black plate carries the countdown in the same heat. **Rejected:** light type on the dark page with a glow, which is what the rest of the site and most event pages look like. The heat colour still means something: it is the event's state, and it goes to white heat when the event starts.
- **Decision:** an oversized name as the picture (the skill's `word` hero). With no photograph the skill leaves `word` or `statement`, and the name is short enough to run edge to edge.
- **Decision:** the skill's hero rules are applied inside the site's system: one screen, equal edges, at most two buttons, plain copy, one entrance, one scroll moment. **Rejected:** installing its kit (`system.css`, its fonts, dealt palette, nav) and arming its finish gate. The gate judges a whole page built from the kit, and would fail this site for its nav, chat button and section heights, which nobody asked to change.
- **Decision:** `VideoEventTakeover`, its CSS and the `heroVideo` field go. No event uses them after this, and git keeps them.
- **Decision:** the address is a link to Google Maps. **Rejected:** a third button.
- **Assumption:** when the event ends (11 PM, no end time given) the F.M.R video hero returns by itself, as now. The poster stays in the agenda and trending.

## Files to touch
- `components/ClubHero.tsx`: new. `components/Hero.tsx`: use it, remove `VideoEventTakeover`.
- `data/events.ts`: `customHero: "fmr-club"` replaces `heroVideo`.
- `app/globals.css`: the plate, the name's size, the entrance, the scroll moment.
- `lib/dictionary.ts`: the keys below, ES and EN.

## Requirements
1. No `<img>`, `<video>` or background image of a photograph in the hero.
2. Name, date, venue, countdown and both buttons fit on the first screen at 1440x900 and 390x844. No horizontal scroll from 320 px.
3. At the start time the clock gives way to "Ya empezó". When the event ends the F.M.R hero returns with no deploy.
4. "Forma parte de Forest Media Récords" and "Agregar al calendario" stay.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| `hero.clubLead` | El primer evento oficial de Forest Media Récords. | Forest Media Récords' first official event. |
| `hero.unitsOne` | Día, Hora, Minuto, Segundo | Day, Hour, Minute, Second |
| `hero.clubLive` | Ya empezó | It has started |
| `hero.clubLineup` (screen readers) | Artistas | Line-up |
| `hero.clubMap` (screen readers) | Abrir en Google Maps | Open in Google Maps |

Date, time, venue, address and names come from `data/events.ts`.

## Design and motion
- **Desktop:** FMR CLUB in black, edge to edge on the hot plate. Under the name: lead and date on the left, the six names on the right. The black plate below: countdown left, address and buttons right.
- **Phone:** FMR over CLUB, full width; date and venue; countdown; names in two columns; buttons.
- **Entrance, once:** the name rises out of its mask, then the rest follows. About 1 s.
- **Scroll:** the plate cools to black as it leaves (view timeline, opacity only).
- **Reduced motion:** everything stands still and readable.

## Security, privacy and money
None. The map link is a plain link; nothing loads from Google.

## Cost impact
None. The page gets lighter: no hero video on first load.

## Vault updates
`Hero` note, daily note, `DESIGN.md` (this takeover replaces the video one).

## Acceptance criteria
- [ ] Requirements 1 to 4 in ES and EN at 1440, 1024, 768, 390, 360 and 320 px.
- [ ] Text contrast at least 4.5:1 on the hot plate, in both heat states.

## Checks
- [ ] `npx tsc --noEmit`, eslint, `npm run build`, vault check, the impeccable detector, the skill's `copy-lint`
- [ ] Screenshots: all widths, before, during and after the event, reduced motion

## Manual test steps
1. `npm run dev`, open `http://localhost:3000`.
2. Watch the entrance, then scroll: the plate cools as it leaves.
