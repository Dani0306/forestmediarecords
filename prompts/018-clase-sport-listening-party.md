# 018 · "Clase Sport" listening party hero, with an RSVP

**Date:** 2026-12-21 · **Branch:** `feat/clase-sport-listening-party` · **Status:** built

## Goal
Leykan × Proxxent's "Clase Sport" listening party (Tuesday 22 December, 8:00 PM, Caudillo Bar, Sabaneta) leads the first screen in the default hero design, with its flyer, until it ends. Visitors confirm whether they'll be there with one tap.

## Docs read
- `prompts/hero-design.md` (the default hero, its event mapping), `prompts/016-feliz-navidad-hero.md`, `docs/Features/Hero.md`.
- The flyer: `marketing/leikan-listening-party/leykan-listening-party.jpeg` (756×1344). It prints: "Leykan x Proxxent", "Clase Sport", "Listening party", "Martes 22 de diciembre", "8 PM", "Caudillo Bar - Sabaneta". No address, end time or ticket link.

## Code inspected
- `components/SongHero.tsx`, `components/LoopVideo.tsx`, `components/Hero.tsx` (a `main: true` event takes over through `EventTakeover`).
- `lib/scorePoll.ts`, `app/api/event-vote/route.ts`, `lib/joyaVote.ts`, `components/joya/Poll.tsx`: the 1-to-10 polls.
- `data/events.ts`, `lib/ics.ts`, `lib/assistantContext.ts`, `data/legal.ts`.

## Decisions and assumptions
- **Decision:** the event uses the default hero (`SongHero`), not `EventTakeover`. `SongHero` gets a shared layout that takes either a release or an event, as `prompts/hero-design.md` asks. **Rejected:** a one-off hero for this party.
- **Decision:** the background is Leykan's photo sitting on a black car (`public/artists/leykan/leykan-2.avif`), still, in a wide cut (him at the right, the left fading to black) and a tall cut for phones. **Rejected:** the old "Por Deporte" loop (only 3.6 s without its burned-in title) and the reels footage from KHORA PERREO (not clearly Leykan, with other brands in shot). A clip from the team replaces the photo if one arrives.
- **Decision:** the RSVP takes the poll's place: "¿Vas a estar con nosotros?" with two keys, "Ahí estaré" and "Esta vez no", one answer per browser, stored like the other polls. After answering, the visitor sees how many confirmed. A small countdown sits beside the question. **Rejected:** the 1-to-10 keys (they rate, they don't confirm), and showing the count before answering (it would start at zero).
- **Decision:** the title is "Clase Sport"; under it, "Listening party de Leykan × Proxxent", then "Mañana · 8:00 PM · Caudillo Bar, Sabaneta" (today: "Hoy"). **Rejected:** "Listening party" as the title, which buries the EP's name.
- **Decision:** with no ticket link, the hot button is "Agregar al calendario". The flyer opens full size when tapped.
- **Assumption:** the end time. With none, the hero hands back to "Feliz Navidad" at 10 PM (start + 2 h). Daniel picks it.
- **Assumption:** "Clase Sport" is Leykan's EP with Proxxent, as the flyer says. Proxxent isn't on the roster, so it's a guest name.

## Files to touch
- `data/events.ts`: the event (`main: true`, `rsvp: true`, flyer, tagline, hero photo).
- `public/main-event/clase-sport-flyer.webp`, `public/hero/hero-clase-sport.webp`, `hero-clase-sport-tall.webp`: new.
- `components/SongHero.tsx`: one layout for a release or an event; `components/Hero.tsx`: route the event there.
- `components/RsvpLine.tsx`: new. `app/api/event-rsvp/route.ts`: new, on `lib/scorePoll.ts` (generalised to two choices).
- `lib/joyaVote.ts`, `lib/dictionary.ts`, `lib/assistantContext.ts`, `data/legal.ts`.
- `prompts/hero-design.md`: the event mapping, as built.
- `app/preview/clase-sport/page.tsx`: dev-only, the RSVP states.

## Requirements
1. Until it ends, the first screen is the party in the default hero; then "Feliz Navidad" returns by itself.
2. The RSVP accepts one answer per browser, only before the party starts; the result appears after answering.
3. During the party the RSVP line reads "Ya empezó".
4. The agenda shows the party, and its nav link appears while it's upcoming.
5. "Forma parte de Forest Media Récords" stays.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| tagline (data) | Listening party de Leykan × Proxxent | Leykan × Proxxent listening party |
| `hero.rsvp.question` | ¿Vas a estar con nosotros? | Will you be there with us? |
| `hero.rsvp.yes` / `no` | Ahí estaré / Esta vez no | I'll be there / Not this time |
| `hero.rsvp.count` | {n} confirmados | {n} confirmed |
| `hero.rsvp.thanksYes` / `thanksNo` | Te esperamos. / Gracias por avisar. | See you there. / Thanks for letting us know. |
| `hero.rsvp.left` | Faltan {time} | {time} to go |

## Design and motion
- The default hero, unchanged: photo at the right, flyer in the cover's place (as tall as the cover), title, two lines, hot calendar button, steel join button, RSVP line. Same entrance; the photo pushes in on scroll; reduced motion: still.
- RSVP keys: 44px plates, "Ahí estaré" lit in the event's heat when chosen. Previews: `/preview/clase-sport?rsvp=open|sending|yes|no|already|error|limit`.

## Security, privacy and money
- Same store, cookie (`fmr_voter`), per-network cap and honeypot as the other polls. `data/legal.ts` names the RSVP. No new env vars.

## Cost impact
None beyond a few Upstash commands per answer.

## Vault updates
- `docs/Features/Hero.md`, `docs/Features/Agenda.md`, today's daily note, `prompts/hero-design.md`.

## Acceptance criteria
- [ ] The checklist in `prompts/hero-design.md`, at every size, ES and EN, reduced motion, every RSVP state.
- [ ] The hero hands back to "Feliz Navidad" after the end time (tested with a moved clock).

## Checks
- [ ] `npx tsc --noEmit`, `npx eslint app components data lib`, `npm run build`

## Manual test steps
1. `npm run dev`, open `/` and `/preview/clase-sport?rsvp=yes`.

## Change, 2026-12-21 (Daniel, after it was built)
The flyer takes priority, not Leykan's photo: the background decision above is replaced. With `posterLead: true` the whole flyer takes the artist's place over a glow made from itself, and the two photo crops were deleted. Built on `feat/flyer-first`, merged and pushed without a review step, at Daniel's request.
