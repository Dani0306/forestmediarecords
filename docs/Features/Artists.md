---
type: feature
status: built
date: 2026-10-05
code: "components/Roster.tsx"
tags:
  - feature
related:
  - "[[Artist stage with tabs]]"
---

# Artists

**Code:** `components/Roster.tsx`

## What it does
Section title "Nuestros Artistas". One artist at a time:
- **Roster index** (portrait, "01 · 05 fotos", big stencil name, heat rule under the selected one) chooses the artist; arrow keys move between tabs, so it scales to any roster size.
- **Stage** (74vh / 44rem): photos graded with `.iron-photo` (iron duotone), cross-fading via thumbnails. On desktop the same graded photo, softened, fills the whole stage as the background the black glass sits on, and a sharp copy covers the area left of the profile in its own proportions, so faces stay in frame.
- **Escuchar** button next to the name: a hot plate with a play key and equalizer bars that opens Spotify / YouTube links from `listen` in `data/artists.ts` (empty shows "Muy pronto").
- **Profile** on `.glass-side`: role and sample tag, name with the Escuchar button, bio intro + "Leer biografía completa", facts grid (genre, city, since, next date in its heat colour, then a full-width row of social icon buttons (`links` in `data/artists.ts` names a `platform`: instagram, tiktok, x, threads, facebook, youtube, spotify, soundcloud; marks in `components/icons.tsx`); no Kick field, the artists have no Kick channels), thumbnails.
- Data: `data/artists.ts` → `profile`. **Lentino** is real (2026-10-06): bio summarised from Daniel's text (born in Sincelejo in 1997, in Medellín since 2022, reguetón · R&B · trap, songs "La Vuelta" and "BM", upcoming "Sobrio" with RS el Italiano). **RS el Italiano** has his real bio too (2026-10-09); no artist carries a sample tag.

## Lowkey (2026-10-06; real profile 2026-11-22)
- 2026-11-22: the team sent his bio, genres (urbano / afro), links (Instagram, TikTok, YouTube, Spotify) and five new WebP photos (`lowkey1–5.webp`, replacing the old AVIFs). City and join year are still empty ("Por confirmar"). The playlist of songs he produced has no field yet.
- Third artist (added by Daniel): photos in `public/artists/lowkey/`. `lowkey-1.avif` is cropped from the story screenshot (kept in `source/artists/lowkey1-screenshot.avif`). Each photo has its own `focus` so the stage centres on him (studio shots with the subject low in the frame); sizes and alt text were fixed (they had been copied from Lentino).

## RS el Italiano (real, 2026-10-09)
- Renzo Scoppettone: singer, songwriter and producer of Italian descent, 10+ years in urban music, rooted in trap. Bio summarised from Daniel's text in three paragraphs; genres Trap · Música urbana. "En Forest desde" is **por confirmar** (the 2024 placeholder was removed).

## Nikosan (2026-10-09)
- Nicolás Lozano, **Nikosan**, beatmaker and music producer from San Javier, Medellín. Photos `public/artists/nikosan/nikosan-1–3.avif` (studio, blue/red/green light). Bio summarised from Daniel's text in three paragraphs.
- Genres and "En Forest desde" are **por confirmar** (the note "9/10/2018" from the team is unclear: start in music or date he joined?). The stage shows "Por confirmar" when `genres` is empty.

## Open issues
- [x] Nikosan genres: Rap, BoomBap, Trap, Drumless (2026-10-17)
- [ ] Nikosan: what "9/10/2018" refers to; Spotify/YouTube
- [ ] Spotify and YouTube URLs for each artist (`listen` in `data/artists.ts`): Lentino done 2026-10-10 (Spotify, YouTube @lenttino; links Instagram lenttino, TikTok @lenttino_, X @lentinolr, Threads @lenttino); RS el Italiano done 2026-10-10 (Spotify artist 4EZilV2kRfc5pkbaCb7eDn, YouTube @rs.italiano; links Instagram rselitaliano, TikTok @rs_italiano, Facebook RS.ITALIANO, Threads @rselitaliano); Lowkey done 2026-11-22 (Instagram lowkey.bpm, TikTok @lowkey.bpm, YouTube @weloveulowkey, Spotify artist); Nikosan pending
- [ ] RS el Italiano bio and facts are mock-ups
- [x] Lentino joined Forest about two months before 2026-10-06: `since: "2026"`
- [ ] Release date of "Sobrio" (not set yet); add it to the [[Agenda]] as a release once dated
- [x] RS photos replaced 2026-10-21: `rsmain.avif` + `rs-estudio-1–4.avif` (re-encoded 2026-10-21 to 1440×1920 4:2:0, ~20 KB each, because the 3024×4032 4:4:4 originals were heavy for the image optimizer; originals in `source/artists/rs-originals/`; red-lit studio session, each with a `focus`; no `lift`)

## Decisions
[[Artist stage with tabs]], [[Artist stage as a reel]] (superseded)

- 2026-11-10: Lentino's bio replaced with the full text from the team (nickname «El de la Magia», Luis Lentino, started in Barranquilla in 2018, moved to Medellín in 2022; releases La Vuelta, Stalker, Stripper, BM, Coronao; upcoming «Contacto Cero» single and «Sobrio» with RS el Italiano). Four paragraphs, ES and EN; the first is the short intro. The nickname is plain text (the pasted version used Fraktur Unicode letters, which read badly on screen readers).
- 2026-11-14: **Leykan** (winner of [[Futuras Promesas 4]]) added as the fifth artist, with placeholders until the team uploads the real profile: `profile.sample: true` (tagged "Biografía de ejemplo"), empty genres, city and `since` (all read "Por confirmar"), `links: []`, empty `listen` ("Links muy pronto"). Photo `leykan-1.webp` (since replaced) is the framed picture cropped from his FT4 poster (350×410, soft when shown large; swap for a proper portrait). The roster now shows an empty city as "Por confirmar" too. To fill in: bio, role, genres, city, since, links, Spotify, YouTube.
- 2026-10-23: added the "FMR" video-shoot photos (`rs-fmr-1…6`, after `rs-main`; `lentino-fmr-1…2`, before the first existing photo).

- 2026-11-15: Leykan's profile is real now (see [[2026-11-15]]); photos `leykan-2.avif` and `leykan-3.avif`. Still empty: his latest release.

- 2026-11-21: Lentino: `lentino-6.webp` first; `lentino-7.webp` (3D avatar) replaces `lentino-fmr-2.avif`.
- 2026-12-13: the roster card's "Próxima fecha" names the venue under the date for concerts (streams are all on Kick, so they stay as date and type).
- 2026-12-15: the next date of Lentino, RS el Italiano and Leykan is FMR Club (17 Dec); Lowkey is not on its line-up.

- 2026-12-19 ([[Home led by two actions, no permanent Kick content]]): each artist's [[Top songs]] show as a strip under the stage, in the same tab panel.
