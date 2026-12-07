# 009 · "Lo más reciente en Kick": Futuras Promesas moves into the Kick section

**Date:** 2026-12-06 · **Branch:** `feat/lo-mas-reciente-en-kick` · **Status:** built

## Goal
The standalone "Futuras Promesas 4" section comes off the page. The Kick section is renamed "Lo más reciente en Kick" / "Latest on Kick" and leads with the most important recent event on Kick: Futuras Promesas 4, shown with its full case board (all six posters, red strings, the winner and the guest judge). Upcoming streams and the channels stay under it.

## Code inspected
- `components/FuturasPromesas.tsx` (415 lines): the FP4 case board as its own `<section id="futuras-promesas">`. Its header has the stencil title with a heat "4", a date line, the lede and the winner. Below it, the board: the guest judge's print in the centre, competitors pinned around it, strings measured from layout, and scroll-pinned motion.
- `components/KickSection.tsx` (367 lines): "En vivo en Kick". It leads with `editions[0]` from `data/kick.ts` (already FP4): stencil name, meta line, winner, guest judge, line-up, a hot "Ver en Kick", and two posters on the right over a blurred glow. Under that, a plate with upcoming streams and the channels.
- `data/kick.ts`: `editions` (newest first). `data/futurasPromesas.ts`: the FP4 board's data. `data/events.ts`: the FP4 event has `replay: "https://youtu.be/p_ai7crPUf0"` (the full session on YouTube).
- `components/Hero.tsx` links to `#futuras-promesas` (FP takeover and winner modes, not active now). `SiteNav`/`SiteFooter` link to `#kick`.

## Decisions and assumptions
- **Decision:** turn the case board into a block rendered inside the Kick section (`FuturasPromesasBoard`, with headings stepped down from h2 to h3). It keeps the anchor `id="futuras-promesas"` so old links still land on it. **Rejected:** keeping the Kick section's two-poster showcase and only deleting the FP section. You asked to move the section, and the board is the richer piece; showing both would repeat the same posters.
- **Decision:** the Kick section's lead becomes the FP4 block:
  - a header row with "Futuras Promesas 4" (stencil, heat "4"), the date line and the lede;
  - the winner, the guest judge and the line-up as the Kick showcase rows have them;
  - a hot "Ver la sesión completa" (the YouTube replay already in `data/events.ts`) and a steel "Ver en Kick";
  - then the full-width board.

  The old two-poster column goes, so the posters aren't shown twice.
- **Decision:** the block shows while `editions[0]` is FP4. When the team adds the next Kick event at the top of `data/kick.ts`, the section falls back to the current poster showcase for it. **Rejected:** hard-wiring FP4 into the section forever; "lo más reciente" has to change with the next event.
- **Assumption:** the copy. Title "Lo más reciente en Kick" / "Latest on Kick". The intro: "Kick apoya a Forest Media Récords en streaming y creación de contenido. Esto es lo último que pasó en nuestros canales." / "Kick supports Forest Media Récords in streaming and content creation. This is the latest from our channels."
- **Assumption:** the section keeps its place in the page order (after Streamers) and its `#kick` anchor (nav "Kick").

## Files to touch
- `components/FuturasPromesas.tsx`: becomes a block, not a section (h3 headings, no outer `<section>`, anchor kept). The header gains the replay action.
- `components/KickSection.tsx`: new title and intro; renders the FP block as the lead while `editions[0]` is FP4, otherwise today's showcase.
- `app/page.tsx`: remove `<FuturasPromesas />`.
- `lib/dictionary.ts`: `kick.title`, `kick.body` (ES/EN), and `fp.replay` ("Ver la sesión completa" / "Watch the full session").
- `lib/assistantContext.ts`: if it points to the FP section, point it to "Lo más reciente en Kick".
- `app/globals.css`: only if the board needs spacing changes inside the Kick section.
- `DESIGN.md` (Case Board and Kick Showcase entries), the vault: `docs/Features/Futuras Promesas 4.md`, `docs/Features/Kick section.md`, `docs/Home.md` (page order), daily note.

## Requirements
1. There is no standalone Futuras Promesas section, and the page order lists one section fewer.
2. The Kick section's h2 reads "Lo más reciente en Kick" (EN "Latest on Kick"), with the new intro and the "Con el apoyo de Kick · kick.com/leolugolive" line.
3. It leads with Futuras Promesas 4: title, date line, lede, winner Leykan, guest judge Lowkey, the line-up, a hot "Ver la sesión completa" (YouTube replay) and a steel "Ver en Kick", then the full case board (pins, strings and hover behave as today). Upcoming streams and channels follow.
4. `#futuras-promesas` still scrolls to the board, and `#kick` to the section.
5. Phone (390px): no horizontal scroll; the board uses its phone layout (guest first, competitors two across, no strings), as today.
6. Reduced motion: as today (no pin-on, strings or stamp animation).

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| `kick.title` | Lo más reciente en Kick | Latest on Kick |
| `kick.body` | Kick apoya a Forest Media Récords en streaming y creación de contenido. Esto es lo último que pasó en nuestros canales. | Kick supports Forest Media Récords in streaming and content creation. This is the latest from our channels. |
| `fp.replay` | Ver la sesión completa | Watch the full session |

## Design and motion
- No new pieces: the FP header, the case board and the Kick plate as they are, stacked under one heading. The Kick section's blurred-poster glow stays behind the lead, and the board's grid plate sits on top. The board's own scroll choreography keeps working; its section-level `overflow: clip` moves to the Kick section, which already has it.

## Changes while building
- The header keeps the FP section's own winner block, and the guest judge and line-up stay on the board itself (judge print and competitor prints), so the Kick showcase's rows weren't duplicated above it.
- Also fixed: the chat assistant still described a "Lo nuevo" section (removed in the same batch, commit "remove the Lanzamientos and La forja sections"); it now points to "En tendencia".

## Security, privacy and money
- None.

## Cost impact
- None (one section fewer; same images).

## Vault updates
- Feature notes for FP4 and the Kick section, a short decision note ("The Kick section leads with the latest Kick event"), `docs/Home.md` order, today's daily note, `DESIGN.md`.

## Acceptance criteria
- [ ] The FP section is gone; the Kick section reads "Lo más reciente en Kick" and contains the FP4 header and board.
- [ ] "Ver la sesión completa" opens the YouTube replay.
- [ ] Old `#futuras-promesas` links land on the board.
- [ ] Desktop and phone, ES/EN, reduced motion all check out.

## Checks
- [ ] `npx tsc --noEmit`, `npm run lint` (changed files), `npm run build`
- [ ] Click-through at 390px and 1440px, ES/EN, reduced motion; impeccable detector
- [ ] Vault check

## Manual test steps
1. `npm run dev`, open `http://localhost:3000/#kick`.
2. Check the title, the FP4 header, the board and the replay button; hover a poster (desktop).
3. Open `http://localhost:3000/#futuras-promesas`: it lands on the board.
4. 390px; EN; reduced motion.
