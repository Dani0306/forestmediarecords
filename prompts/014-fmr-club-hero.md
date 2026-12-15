# 014 · FMR Club leads the hero

**Date:** 2026-12-15 · **Branch:** `feat/fmr-club-hero` · **Status:** built

## Goal
Until Thursday 17 December, 9 PM, the first thing a visitor sees is FMR's first official event: its poster and a live countdown over the F.M.R video. The event is also number 1 in "En tendencia".

## Docs read
- `docs/Features/Hero.md`, `docs/Features/Agenda.md`, `docs/Features/Trending.md`, `DESIGN.md` (Event Takeover, Release Takeover): a `main: true` event already takes over the hero; its background is a blur of its own picture, not a video.

## Code inspected
- `components/Hero.tsx`: `EventTakeover` (poster, title, countdown, actions), `BigCountdown` (turns into "En vivo" at zero), `LoopVideo`, `ReleaseTakeover` (the F.M.R loop and its scrim). All reused.
- `data/events.ts`: `khora-perreo` exists since 2026-12-13, `main: false`, no image.
- `data/trending.ts`: 10 cards; champion at 3 and Futuras Promesas 4 at 10 by the team's request.
- `public/main-event/final-flayer.jpeg`: 756×1344. Prints FMR CLUB, KHORA PERREO, Jueves 17 diciembre, 9:00 PM, Provenza, Cra 35 # 7-83, segundo piso de Perro Negro. Line-up: Lentino, Leykan, Falo KLK, RS el Italiano, Cheese Wiz, Kameron Gray.

## Decisions and assumptions
- **Decision:** a stripped takeover for events that run over a video (`heroVideo` on the event): video, poster, date line, countdown, two buttons. **Rejected:** the standard `EventTakeover` with a video behind it. Its huge title, stamps and labels repeat what the poster prints, and the team asked for those to go on 2026-12-11.
- **Decision:** the event is named "FMR Club", as on the poster, replacing "FMR en KHORA PERREO". **Rejected:** keeping the old name, which would not match the poster beside it.
- **Decision:** the F.M.R teaser card ("Avance de «FMR»") leaves trending to keep it at 10. The song and official video are both out, and removing this one keeps the champion at 3 and Futuras Promesas 4 at 10. **Rejected:** dropping the last card, which the team placed there on purpose.
- **Decision:** a `guests` list on the event (Falo KLK, Cheese Wiz, Kameron Gray), so the agenda and the chat assistant give the full line-up. They are not roster artists, so they get no card or slug.
- **Decision (team, with the approval):** the line-up follows the poster, so Lowkey comes off the event.
- **Decision:** an optional `address` on the event (as printed on the poster) feeds the calendar file and the chat assistant; `place` stays short for the cards.
- **Assumption:** no end time was given, so the event ends after 2 h (11 PM, the site's default) and the hero returns to F.M.R by itself. Set `end` to change it.

## Files to touch
- `data/events.ts`: `heroVideo` and `guests` fields; the event's title, place, poster, line-up, `main: true`.
- `components/Hero.tsx`: `VideoEventTakeover`, picked when a main event has `heroVideo`.
- `app/globals.css`: poster size for this mode, if the existing classes don't fit.
- `components/Agenda.tsx`, `lib/assistantContext.ts`: include `guests`.
- `lib/eventPhoto.ts` or the event: real alt text for the poster.
- `data/trending.ts`: new card at 1, teaser card out.

## Requirements
1. The F.M.R loop plays behind the hero; under reduced motion its poster frame shows.
2. The event poster shows whole, uncropped, over the video, with the countdown to 2026-12-17 21:00 Medellín time.
3. At zero the clock becomes "En vivo"; when the event ends the F.M.R hero returns with no deploy.
4. "Agregar al calendario" and "Forma parte de Forest Media Récords" stay in the hero.
5. Trending: FMR Club 1, F.M.R video 2, champion 3, F.M.R song 4, Futuras Promesas 4 at 10; ten cards.

## Copy (ES / EN)
No new dictionary keys. Event title "FMR Club" in both. Trending meta: "Jueves 17 de diciembre · 9 PM · KHORA PERREO" / "Thursday, December 17 · 9 PM · KHORA PERREO".

## Design and motion
- Phone: poster centred and about half the screen tall, countdown under it, both on the first screen. Desktop: poster on the left at near full height, date line, countdown and buttons on the right.
- The scrim darkens the video enough for the poster and clock to lead. Heat colour comes from the event's state. Motion is what exists: the seconds tick and the hero exit.

## Security, privacy and money
None.

## Cost impact
None. The video is the one already served.

## Vault updates
`Hero`, `Agenda`, `Trending`, `Artists` notes; today's daily note; `DESIGN.md` (the new takeover); open question on the end time and ticket link.

## Acceptance criteria
- [ ] Requirements 1 to 5 hold in ES and EN, at 390 and 1440 px, with no horizontal scroll.

## Checks
- [ ] `npx tsc --noEmit`, eslint, `npm run build`, vault check
- [ ] Screenshots: phone and desktop, before, during and after the event (faked clock), reduced motion

## Manual test steps
1. `npm run dev`, open `http://localhost:3000`: video, poster and countdown.
2. Scroll to "En tendencia": FMR Club is 01.
