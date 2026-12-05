---
type: feature
status: built
date: 2026-12-04
code: "components/JoyaOculta.tsx"
tags:
  - feature
related:
  - "[[Top songs]]"
  - "[[Artists]]"
  - "[[Weekly previews are our own clips]]"
---

# Joya oculta

**Code:** `components/JoyaOculta.tsx`, `data/joyaOculta.ts`, `lib/usePreviewPlayer.ts` (shared player), crate styles under "La joya oculta" in `app/globals.css`, copy in `joya` (`lib/dictionary.ts`), dev preview `app/preview/joya-oculta/page.tsx`. Prompt: `prompts/007-joya-oculta.md`.

## What it does
"La joya oculta de esta semana" / "This week's hidden gem", anchor `#joya`, the **second section** of the page (right after the [[Hero]]). **One song a week**, a lesser-known one, picked by the team from Lentino, RS el Italiano or Leykan (Lowkey and Nikosan have no songs with Forest yet; from the team, 2026-12-04). The record is pulled up out of a steel crate as the section scrolls in. Beside it: artist, title, the team's note, a ~30 s clip played on the site, and the whole song on Spotify (hot button) and YouTube.

- **Every Friday** a new gem comes out (from the user, 2026-12-04). The header says it ("Cada viernes, una joya nueva") and counts down to the next Friday in Medellín time ("Próxima joya · viernes 11 de diciembre · en 3 días"; "Hoy sale la joya de la semana" on Fridays, live heat). A week runs Friday to Thursday (`from`/`to`).
- **Inbox `joya-semana/`** (repo root, outside `public/`): the team drops `portada.*` and `fragmento.*` (or the full song as `cancion.*` plus the start time) and asks Claude to "procesa la joya de la semana"; Claude writes the WebP cover and the ~30 s MP3 into a folder named after that Friday inside public/joya and updates the data. Only its `README.md` is in git; the folder is in `.vercelignore`.
- **Hidden while `song` is `null`**: no placeholder song on the live site. Review the design at `/preview/joya-oculta` (`npm run dev`; `?joya=playing`, `?joya=error`, `?cover=none`, `?clip=none`). Its test tone lives in `public/joya/_sample/` (git-ignored).
- **Weekly update** (the doc comment in `data/joyaOculta.ts`): set `from`/`to`, replace `song`, put the cover and clip in a folder named after `from` inside public/joya, delete last week's folder.
- **Clips**: our own MP3s (~30 s, 1 s fade in, 2 s fade out, 128 kbps), loaded only on play. One page-wide player (`usePreviewPlayer`), shared with [[Top songs]], so a clip anywhere stops the other. It pauses when the tab hides.
- The footer links to it while there is a song. The [[Chat assistant]] knows the week's pick (`joyaInfo()`).
- History: first built 2026-12-04 as a crate of one song per artist (the user's pick of four concepts); the same day the team made it **one song a week**, so the crate became the stage the one record is pulled out of (the user's pick over "this week plus past gems").

## Open issues
- [ ] The first week's song: artist (Lentino, RS el Italiano or Leykan), title, audio, start of the 30 s, cover, Spotify/YouTube links, an optional "why" line, and the week's dates
- [ ] Confirm the clips are cleared for promotional use (the artists' own songs)
- [ ] Main-nav entry, if wanted (footer only for now)

## Decisions
- [[Weekly previews are our own clips]]
