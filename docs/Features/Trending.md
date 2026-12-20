---
type: feature
status: built
date: 2026-10-06
code: ""
tags:
  - feature
related:
  - "[[Placeholder content policy]]"
  - "[[Trending as a ranked media mosaic]]"
---

# Trending

> [!warning] Removed from the site on 2026-12-19 ([[Home led by two actions, no permanent Kick content]]). The code is in git history before that date.

**Code:** components/Trending.tsx (removed), data/trending.ts (removed), clips in public/trending/ (removed)

## What it does
"En tendencia" / "Trending", caption "En Forest Media Récords". Sits between the [[Agenda]] and [[Artists]], anchor `#tendencia` (nav from 1280px wide, always in the mobile menu and footer).
- Items in data/trending.ts (removed), ranked by order: the first takes the big slot. Rank colours the numeral by heat.
- Media is a short loop (`kind: "video"`, WebM + poster) or a still (`kind: "image"`).
- Videos play on hover (mouse), when centred in view (touch), or from the "Ver avance" button; under reduced motion only the button plays them. The heat line shows playback progress.
- Items with `href` get a link. The four Futuras Promesas cards (#3 and #2, winner and line-up) link to the full sessions on YouTube since 2026-10-13 (#3 `N9ULbUEwrAA`, #2 `xcGN1dQ535c`; constants `FP3`/`FP2` in data/trending.ts (removed)), labelled "Ver en YouTube"; the two winner cards go to the winner's Instagram instead ("Ver en Instagram": 2BLE B instagram.com/el2ble_b, Jhanky instagram.com/jhanky.10).
- Details sit on a lean glass band so the picture keeps most of the card: the action is a 44px icon button beside the title (labelled only on the lead card on desktop), and the meta line is one line on the smaller cards. The photo grade is lighter than in the rest of the site (grayscale 85%, duotone 60%) and still heats to true colour on hover, focus or while a clip plays.

## Current items (2026-10-21)
- 2026-10-26: **Coronao** (slot 1) and **La Vuelta** (slot 4), Lentino's new singles, kind `music`, linking to Spotify. See [[Releases]]. The FMR teaser moved to slot 2.
- 2026-10-24: **Avance de «FMR»** now leads (slot 1); the 2BLE B Futuras Promesas #3 winner card is slot 2.
- 2026-10-23: added **Avance de «FMR»** (`fmr-avance`, video `trending/fmr.mp4`/`.webm`, 10 s, 1280×720, muted, 1.6 MB / 1.1 MB). Encoded from the team's 4K HEVC `fmr.mov`; its rotation tag was wrong (landscape footage), so it is rotated `transpose=2`. Original in `source/trending/fmr-original.mov`. Sits just before the two "FMR" photo cards.
- 2026-10-21: the "Presentación de la página web oficial" card now plays the promo ad (`trending/anuncio-web.mp4`/`.webm`, 12 s, 1280×720, muted, ~1.1 MB each, from `marketing/anuncio-2026-10/forest-anuncio-16x9-sin-voz.mp4`; replaces the placeholder artwork).
- Added 2026-10-21 (slot 2): **El sorteo del Mundial de Tiraderas** (16 Oct, Leo's Kick channel; image `tiraderas/sorteo.avif` is the YouTube thumbnail of the draw video; links to https://youtu.be/bVALI_U5n5g, "Ver en YouTube"). See [[Mundial de Tiraderas]].
- Added 2026-10-21 (slot 3): **Lentino graba su nueva canción** (video `trending/lentino-nueva-cancion.mp4`/`.webm`, 8 s cut of the team's `source/hero/poster1-lentino.webm`, 1024×576; meta "Nueva canción muy pronto", no release date given). The older "Lentino en el estudio" card (`lentino.webm`) stays right after it. The list below is the 2026-10-09 order.
1. 2BLE B gana Futuras Promesas #3 (poster)
2. RS el Italiano en el estudio (video `trending/renzo-estudio-01.webm`, 6 s, from `renzoclip.webm`)
3. Nikosan llega a Forest Media Récords (`artists/nikosan/nikosan-1.avif`, links to the artists section: "Conocer al artista")
4. Futuras Promesas #3 (poster)
5. Sesión en el estudio (video `trending/renzo-estudio-02.webm`, 6 s vertical, from `renzoclip2.webm`)
6. Presentación de la página web oficial (placeholder artwork)
7. Jhanky gana Futuras Promesas #2
8. Futuras Promesas #2

After the lead three, cards run three across; a last row of two (or one) stretches to fill the width.

Items with an `href` starting with `#` show "Ver en la agenda" and stay on the page; others open in a new tab, labelled "Ver en YouTube" for YouTube links and "Ver en Kick" otherwise (`t.trending.youtube` / `t.trending.open`).

## Open issues
- [ ] Real artwork for the website launch (replace `source/events/lanzamiento-web.avif`, same name)
- [ ] Replace the sample video item with a real production clip
- [ ] Dedicated 4–8 s clips per production (today both come from the hero video)
- [ ] Who is in the hero / trending video, and what is the production called?

## Decisions
[[Placeholder content policy]], [[Trending as a ranked media mosaic]]

- 2026-10-23: two photo cards from the "FMR" video shoot (`fmr-rs-videoclip`, `fmr-lentino-videoclip`) sit before the Lentino new-song card.

- 2026-10-23: a last card alone on its row (desktop) stays 4 columns wide instead of spanning all 12, so its crop keeps the same ratio as the others.

- 2026-10-24: `fmr-bts` card (portrait phone clip, 464×832) at rank 2; `focus: "50% 24%"` keeps the heads in the wide desktop crop.

- 2026-11-20: "F.M.R" cover is number 1 (`fmr-oficial`).

- 2026-11-21: photo strip "La FMR gang haciendo el avance de «FMR»" under the mosaic (`fmrGang` in data/trending.ts (removed), four prints, iron-photo grade).

- 2026-11-23: "F.M.R · Video oficial" is number 1. Video cards can carry an `href`: the link leads, the preview becomes an icon (desktop lead) or is dropped (icon mode).
- 2026-11-26: "La Cantina de Trianiss" is number 2 (`cantina-de-trianiss`, image card, links to kick.com/trianiss); see [[Cantina de Trianiss]].
- 2026-11-26: the Cantina card now uses the cartoon FMR Gang art and reads "Viernes 27 de noviembre · 9:00 p. m. · En vivo en Kick".
- 2026-11-29: the Cantina already happened and its section came off the page; its card moves to **number 4** (after "Por Deporte") and reads "Fue el 27 de noviembre · Kick" / "27 November · Streamed on Kick".
- 2026-12-06: cut to the 10 newest items (team) and the FMR gang photo strip removed; the 13 older items and the media only they used were deleted (`renzo-estudio-01` moved to `public/support/` for the support scene; an orphan `lentino.webm` removed too). Rows after the lead three now balance 2 · 3 · 2. 4,433 → 2,160 px desktop.
- 2026-12-11 (team): two winner cards. **Number 3** is "soyjosema gana el Mundial de Tiraderas" (`mundial-tiraderas-campeon`: his photo, "Le ganó a Coptero en la gran final · 10 de diciembre", links to kick.com/soyjosema; see [[Mundial de Tiraderas]]). **Number 10** is "Leykan gana Futuras Promesas #4" (`futuras-promesas-4-ganador`: the winner's poster, "Jurado invitado: Lowkey · 7 de noviembre", links to the full session on YouTube); it replaced the Futuras Promesas #3 card. "La Vuelta" came out to keep the list at 10. The card's `focus` is `55% 0%` because his hair touches the top of the photo.
- 2026-12-15 (team): FMR Club is number 1 (poster and alt text from `data/events.ts`, links to the agenda). The "Avance de «FMR»" teaser left to keep ten cards; the F.M.R video is 2, soyjosema stays at 3, the F.M.R song is 4 and Futuras Promesas 4 stays at 10.
- 2026-12-18: the FMR Club card (number 1) now reads "Fue un éxito · 17 de diciembre · KHORA PERREO" and leads to the hero's poll ("Votar").

- 2026-12-19: the FMR Club card has no link any more: its poll on the hero closed when "Feliz Navidad" took the first screen ([[Hero]]).
