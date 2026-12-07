# 010 · Compact "Lo más escuchado", a cleaner studio booking, a support section with an artist singing, and a shorter "En tendencia"

**Date:** 2026-12-06 · **Branch:** `feat/compact-sections` · **Status:** built

## Goal
Four sections get shorter and easier to act on:
1. **"Lo más escuchado"** shows both artists' top 3 as two compact charts side by side instead of two huge bands.
2. **The studio booking** becomes one plate: pick a service, a date and slot, leave three details, send. No duplicate price list, no extra fields.
3. **"Apoya a Forest"** becomes a scene: RS el Italiano recording in the studio behind the Bre-B key, instead of a logo and text boxes.
4. **"En tendencia"** keeps its first 10 items and loses the "La FMR gang…" photo strip.

## Measured today (live site, 2026-12-06)
| Section | Desktop (1440px) | Phone (390px) | Target desktop | Target phone |
| --- | --- | --- | --- | --- |
| Lo más escuchado | 2,553 px | 2,675 px | ~1,000 px | ~1,500 px |
| Reserva el estudio | 2,396 px | 4,058 px | ~1,100 px | ~2,000 px |
| Apoya a Forest | 1,844 px | 3,090 px | ~1,150 px | ~2,000 px |
| En tendencia | 4,433 px (23 items) | 1,598 px (snap strip) | ~2,300 px (10 items) | unchanged layout, 10 cards |

## Code inspected
- `components/TopSongs.tsx` + "Sleeve Bands" in `DESIGN.md`: a name ticker, then one band per artist (number one's sleeve up to 32rem with a giant outlined numeral, numbers 2–3 at 16rem). It plays previews through `lib/usePreviewPlayer.ts`.
- `components/Studio.tsx` + `data/studio.ts` + `lib/booking.ts` + `app/api/contact/route.ts`:
  - a five-row rate card with "Reservar" buttons;
  - then a form whose fieldset 01 lists the same five services again;
  - fieldset 02 (date, three slots, the rental stepper) and 03 (name, artistic name, email, WhatsApp, "¿Qué vas a grabar?");
  - a sticky summary.

  The server needs only a name and a valid email (it's the reply-to); everything else is free-form fields.
- `components/Support.tsx` + `data/support.ts`:
  - the vinyl logo plate with three reasons;
  - the Bre-B ingot with its copy strike;
  - the supporters board (all five "Lugar libre" today), a Lowkey studio photo, and a fine-print line.
- `components/Trending.tsx` + `data/trending.ts`: 23 items, plus `fmrGang` (four photos, `public/trending/fmr-gang-1–4.avif`).
- Media: `public/trending/renzo-estudio-01.{mp4,webm,webp}` is RS el Italiano singing at the mic with Medellín at night behind him (5 s loop, 478 KB MP4). It's used today only by a trending item that goes away.

## Decisions and assumptions
- **Lo más escuchado: two charts.** Each artist is a column (side by side from 1024px, stacked on phones):
  - the artist's name in stencil with "Más de <artist>" on an anvil rule;
  - number one as a row with its sleeve (about 11rem) and the record peeking out, the title in stencil, plays, a hot "Escuchar en Spotify", and steel preview and YouTube;
  - numbers two and three as tight rows (heat-coloured mono numeral, 56px cover, title, plays, 44px icon actions).

  The name ticker and the giant drifting numerals go. **Rejected:** keeping the bands and only shrinking them; the empty space is the layout itself.
- **Studio: one plate, three steps.**
  - Left (7 cols): the services as a selectable list (name, price, unit; the "Todo en uno" tag on "Producción completa"). Only the chosen service shows its one-line description. This replaces both the rate card and fieldset 01.
  - Right (5 cols): date and slot (and the rental stepper when renting), then name, email and WhatsApp, then the total, the hot "Solicitar reserva" and one line: "Es una solicitud: te confirmamos por WhatsApp antes de cobrar."
  - Dropped: the separate rate card, "Nombre artístico", "¿Qué vas a grabar?" and the sticky summary.
  - **Rejected:** a multi-step wizard, which adds taps and hides the price.
- **Support: an artist singing.**
  - A full-bleed band with RS el Italiano recording, a muted loop graded in the forge duotone (grayscale with the heat ramp) under dark scrims, with "RS el Italiano en el estudio" as a mono caption.
  - Over it: on the left, the title, the pitch and the three reasons as short stamped lines; on the right, the Bre-B key plate on dark glass (glass is allowed here because it sits over video) with the same copy strike, QR, steps, WhatsApp proof link and PayPal row.
  - Below the band: "Quienes más apoyan" collapses to one line while nobody is listed ("El primer nombre puede ser el tuyo · Escríbenos por WhatsApp"); the full board returns when names exist.
  - The vinyl logo plate and the Lowkey side photo go.
  - The video plays only on screen, shows its poster under reduced motion, and has no sound.
  - **Rejected:** a still photo, because you asked for an artist singing and the clip exists.
- **En tendencia:** keep items 1–10 as ordered in `data/trending.ts`:
  - "F.M.R · Video oficial", "F.M.R", "Por Deporte", "La Cantina de Trianiss", "Leykan llega…", "Coronao", "Avance de «FMR»", "Detrás de cámaras de «FMR»", "La Vuelta", "2BLE B gana Futuras Promesas #3".

  Delete the other 13 and the FMR gang strip. Delete the media files only those removed items used, keeping `renzo-estudio-01` for the support band.
- **Assumption:** the reasons, pitch, key, steps and supporters copy keep their current wording. Only the layout changes.

## Files to touch
- `components/TopSongs.tsx`, `app/globals.css` (sleeve-band rules), `app/preview/lo-mas-escuchado/` (still works).
- `components/Studio.tsx`, `lib/dictionary.ts` (`studio.*`: new step labels and the one-line note), `data/legal.ts` (the privacy text if it lists the dropped booking fields).
- `components/Support.tsx`, `data/support.ts` (a `scene` video entry, with the side photo removed), `app/globals.css` (support band), `lib/dictionary.ts` (`support.scene`, the one-line empty board).
- `data/trending.ts`, `components/Trending.tsx`, `lib/dictionary.ts` (`trending.gang` removed), `app/globals.css` (gang strip rules), `public/trending/` (unused files deleted).
- `DESIGN.md` (Sleeve Bands, Studio Rate Card and Booking, Support Ingot, FMR Gang Strip), the vault (feature notes, daily, decision note "Sections are compacted to what visitors act on").

## Requirements
1. Lo más escuchado:
   - Both artists' top 3 fit in about one desktop screen.
   - Preview play/pause, record spin, Spotify and YouTube all still work, and "Por anunciar" slots still render.
   - The `/preview/lo-mas-escuchado` sample still works.
2. Studio:
   - Choosing a service, date, slot (or rental hours) and filling name, email and WhatsApp sends the same booking email as today (minus the two dropped fields).
   - The total updates. `?booking=sent|error` previews still work.
   - The honeypot stays. Keyboard and screen readers work (radio group, labels, errors announced).
3. Support:
   - The key copy strike, QR, PayPal (when set) and WhatsApp proof all work as today.
   - The video loops only in view and sits on its poster under reduced motion.
   - Text over the video meets contrast (scrims); the section stays hidden while `data/support.ts` holds no way to give.
4. Trending: exactly 10 cards in the original order; the FMR gang strip, its copy and its images are gone; no other section references the deleted files.
5. Every section: 390px with no horizontal scroll, ES/EN, 44px targets, visible focus, reduced motion.

## Copy (ES / EN), new or changed
| Key | ES | EN |
| --- | --- | --- |
| `studio.step1` / `step2` / `step3` | Elige el servicio / Cuándo / Tus datos | Pick a service / When / Your details |
| `studio.requestNote` | Es una solicitud: te confirmamos por WhatsApp antes de cobrar. | It's a request: we confirm on WhatsApp before charging anything. |
| `support.scene` | RS el Italiano en el estudio | RS el Italiano in the studio |
| `support.boardEmpty` | El primer nombre puede ser el tuyo. | The first name could be yours. |
| `top.more` (existing "Más de") | (unchanged) | (unchanged) |

## Design and motion
- All four stay in the forge: tokens, stencil/mono/Archivo, rule-separated rows, steel plates, heat as state, one hot action per decision point.
- **Motion:**
  - Lo más escuchado keeps the cover tilt, the record slide and the spin while playing.
  - The studio keeps the hammer-ease selection (an ember edge on the chosen row) and the form states.
  - Support keeps the key strike and adds the video, which plays only on screen; its duotone heat rises with scroll like `.iron-photo`.
  - Reduced motion turns all of it off.
- Phones first: each section is checked at 390px before desktop.

## Changes while building
- Support: the scene first filled the whole top behind the key plate, which hid RS. It's now a band across the section's top with the title in its dark corner, and the reasons and key plate below, so the artist singing stays visible. Desktop height is 1,656 px (target ~1,150): kept, because the scene is the point of the change.
- Trending: 10 items left one card alone in the last row, so the first row after the lead three is now a pair (rows 2 · 3 · 2), by a general rule (`span()`).
- The studio's existing copy was enough (step labels and the "it's a request" line), so no new studio keys were added. The support copy reuses `board.first` and `board.how`.
- Measured after: Lo más escuchado 871 / 1,671 px, Estudio 1,092 / 1,699 px, Apoya 1,656 / 1,969 px, En tendencia 2,160 / 963 px (desktop / phone).

## Security, privacy and money
- Booking collects less (no artistic name, no free-text message). Update `data/legal.ts` if it lists those fields.
- Support: no change to how money moves (Bre-B key, PayPal link). The video is our own file, so there's no third party.

## Cost impact
- None. Support loads a 478 KB clip only when it's near the screen. Trending loads 13 fewer items' media.

## Vault updates
- Feature notes: Top songs, Studio, Support, Trending; daily note; the decision note above; `DESIGN.md`.

## Acceptance criteria
- [ ] Heights within roughly ±20% of the targets above (measured the same way).
- [ ] All the flows in Requirements still work; `npm run build` passes.
- [ ] 390px and 1440px, ES/EN, reduced motion checked; impeccable detector clean or explained.

## Checks
- [ ] `npx tsc --noEmit`, `npm run lint` (changed files), `npm run build`
- [ ] Screenshots of all four sections at 390px and 1440px; heights measured
- [ ] `?booking=sent|error`, `/preview/lo-mas-escuchado`, `/preview/apoyar` (if it exists)
- [ ] Vault check

## Manual test steps
1. `npm run dev`, open `http://localhost:3000/#mas-escuchadas`: play a preview, then open Spotify.
2. `#estudio`: pick a service, a date and a slot, fill the three fields. Use `?booking=sent` to see the success state (don't send real emails).
3. `#apoyar`: the video plays, "Copiar llave" strikes, the QR opens.
4. `#tendencia`: 10 cards, no gang strip.
5. Repeat at 390px, in EN, with reduced motion on.
