# 006 · Team section redesign: name tabs and one plate

**Date:** 2026-11-29 · **Branch:** `feat/team-section` (same branch, not merged yet) · **Status:** built

## Goal
Replace the vertical roll from [005](005-team-section.md) with a horizontal layout: every person is a tab of the same size in one row (monogram and name), and the chosen person's role and full bio fill one steel plate below it. The CEO keeps priority by going first and being selected when the page loads, not by being bigger. Leonardo Lugo moves to Dirección as co-founder.

## Feedback this answers
- "I didn't like the design… make it horizontal": the user picked "Name tabs + one plate" over a badge rail and scroll-driven credits.
- "Priority to the CEO, but not that much": no more founder plate. Juan is one tab among nine, the first one, with a small "Fundador" tag like Leo's "Cofundador".
- "Leonardo Lugo is also the co-founder": he moves into Dirección, second after Juan.

## Code inspected
- `components/Team.tsx`, `data/team.ts`, the Team block in `app/globals.css` (from 005): rewritten.
- `components/Roster.tsx`: the roster's tab row (arrow keys, heat rule under the selected tab) is the pattern for the new tablist.
- `components/Agenda.tsx`: the "04 / 06" counter with steel arrows, and a newly chosen title struck in with a clip wipe.
- `data/streamers.ts`: Leo's role reads "Canal que apoya a Forest Media Récords".

## Decisions and assumptions
- **Decision:** a WAI-ARIA tablist (roving `tabIndex`, ←/→, Home/End) over one `tabpanel`. **Rejected:** a disclosure per person (005's pattern), because with one shared plate there is only one panel to show.
- **Decision:** equal tabs, Juan first and selected on load. `lead` now means only a small "Fundador"/"Cofundador" tag. **Rejected:** keeping a larger plate for leads, which is what the user asked to remove.
- **Decision:** every plate gets facts from the data on file so they all look equally full: artists show genres and city, streamers their hometown and base, Juan born, hometown, raised in and areas. **Rejected:** facts only for Juan, which made his plate the richest again.
- **Decision:** Leo's team entry is `group: "direccion"`, `lead: true`, with a team role "Cofundador y streamer" / "Co-founder and streamer". I'll also update his role in `data/streamers.ts` to "Cofundador de Forest Media Récords y streamer" / "Co-founder of Forest Media Récords and streamer". That way the streamers section and the assistant say the same thing instead of "Canal que apoya…". **Rejected:** changing only the team list, which leaves two sections disagreeing.
- **Assumption:** Leo stays in "Nuestros streamers" as well; only his role text changes there.

## Files to touch
- `data/team.ts`: optional `role` override and `tag` ("founder" | "cofounder") on entries; Leo moved and retagged; facts built for every member.
- `data/streamers.ts`: Leo's `profile.role`.
- `components/Team.tsx`: rewrite (tab rail + plate).
- `app/globals.css`: replace the roll styles with the tab and plate styles; keep `.touchmark`.
- `lib/dictionary.ts`: `team` keys (tags, counter, prev/next, new fact labels); drop the unused ones (`readMore`, `readLess`).
- `lib/assistantContext.ts`: list the co-founder; it reads the team data, so little changes.
- `DESIGN.md` (Team Roll → Team Tabs), `docs/Features/Team.md`, `docs/Features/Streamers.md`, today's daily note.

## Requirements
1. One row of tabs, all the same size: monogram (48px die) above the name (stencil, up to two lines). Area labels sit over each cluster of tabs on the rail (Dirección, Artistas, Producción musical, Streaming, Desarrollo). The labels are decorative (`aria-hidden`); each tab also announces its area to screen readers.
2. The selected tab: hot monogram, white-heat name, a 3px cherry-to-glow heat rule under it. The others are cold and heat on hover and focus.
3. The rail scrolls sideways (snap) when it doesn't fit: on phones, and later as the team grows. Edges fade with a mask only when there is more to scroll. Choosing a tab scrolls the rail (not the page) to keep it in view.
4. The plate (one `tabpanel`) shows the chosen person: monogram, area, the Fundador/Cofundador tag, an "01 / 09" counter with steel prev/next arrows, role in glow mono, name in stencil, full name in mono, facts on iron hairlines, the full bio, and the link (roster or channel). With no bio, the plate shows "Biografía muy pronto".
5. Keyboard: Tab enters the selected tab; ←/→ move and select; Home/End; Tab again moves into the plate.
6. Juan is selected on load (first entry). Server and first client render match.
7. 390px: no page-level horizontal scroll, 44px targets.

## Copy (ES / EN), new keys
| Key | ES | EN |
| --- | --- | --- |
| `team.tags.founder` | Fundador | Founder |
| `team.tags.cofounder` | Cofundador | Co-founder |
| `team.list` | Integrantes del equipo | Team members |
| `team.prev` / `team.next` | Anterior / Siguiente | Previous / Next |
| `team.facts.genres` / `city` / `base` | Géneros / Ciudad / Vive en | Genres / City / Based in |

## Design and motion
- **Rail:** on the anvil rule under the heading. Each cluster has its area as a stamp label on top and a hairline under the label spanning its tabs, so the areas read as segments of one scale. Tabs are about 8.5rem wide on desktop (all nine fit at 1440px) and 7.5rem on phones.
- **Plate:** a steel `.plate`, 4/8 on desktop. Left: an 8rem monogram, the area and tag, and at the foot the counter with arrows. Right: role, name (`clamp(2.5rem,5vw,4rem)`, width 74), full name, facts (three across), bio (68ch, Archivo), link. On phones the monogram sits beside the role and name and the counter moves to the bottom. A `min-height` on desktop keeps the page from jumping much between short and long bios.
- **Motion:** the rail's monograms are struck in as it scrolls into view (005's view-timeline strike, kept). When the person changes, the plate's monogram is struck (time-based, 0.45s) and the name and bio wipe in from the top (clip-path, 0.5s hammer ease, bio 60ms later). The heat rule slides to the new tab. All of it is off under reduced motion.

## Security, privacy and money
- None (no inputs, no new data collected).

## Cost impact
- None.

## Acceptance criteria
- [ ] All nine people are the same size in one row, Juan first and selected.
- [ ] Leo shows in Dirección as "Cofundador y streamer", here and in "Nuestros streamers".
- [ ] Clicking a tab, the arrows, or ←/→ changes the plate; the rail keeps the chosen tab in view.
- [ ] Every plate has role, facts where on file, bio or "Biografía muy pronto".
- [ ] Phone, desktop, ES, EN and reduced motion checked; no page-level horizontal scroll.

## Checks
- [ ] `npx tsc --noEmit`, `npm run lint` (changed files), `npm run build`
- [ ] Click-through at 390px and 1440px, ES/EN, reduced motion; impeccable detector
- [ ] Vault check

## Manual test steps
1. `npm run dev`, open `http://localhost:3000/#equipo`.
2. Click through the tabs and the arrows; then Tab into the rail and use ←/→, Home, End.
3. Check Leo's tab and the "Nuestros streamers" panel both say co-founder.
4. EN toggle; 390px width (swipe the rail); reduced motion on.
