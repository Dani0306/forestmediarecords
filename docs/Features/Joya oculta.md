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
"La joya oculta de esta semana" / "This week's hidden gem", anchor `#joya`, the **second section** of the page (right after the [[Hero]]). Every week the team picks one lesser-known song per artist who has songs with the label: **Lentino, RS el Italiano and Leykan** (Lowkey and Nikosan have none with Forest yet, so they are left out until they do; from the team, 2026-12-04). The songs stand as sleeves in a record crate. Visitors flip through it (swipe on phones, arrows, ←/→) and the chosen sleeve is pulled out, its record rising from the top. They hear a ~30 s clip on the site and get the whole song on Spotify (hot button) and YouTube.

- **Hidden while `songs` is empty**: no placeholder songs on the live site. Review the design at `/preview/joya-oculta` (`npm run dev`; `?joya=playing`, `?joya=error`). Its test tone lives in `public/joya/_sample/` (git-ignored).
- **Weekly update** (the doc comment in `data/joyaOculta.ts`): set `from`/`to`, replace `songs`, put covers and clips in a folder named after `from` inside public/joya, delete last week's folder.
- **Clips**: our own MP3s (~30 s, 1 s fade in, 2 s fade out, 128 kbps), loaded only on play. One page-wide player (`usePreviewPlayer`), shared with [[Top songs]], so a clip anywhere stops the other. It pauses when the tab hides.
- The footer links to it while it has songs. The [[Chat assistant]] lists the week's picks (`joyaInfo()`).
- First version built 2026-12-04 on `feat/joya-oculta`; no real week yet.

## Open issues
- [ ] First week's songs for Lentino, RS el Italiano and Leykan: title, audio, start of the 30 s, cover, Spotify/YouTube links and an optional "why" line each, plus the week's dates
- [ ] Confirm the clips are cleared for promotional use (the artists' own songs)
- [ ] Main-nav entry, if wanted (footer only for now)

## Decisions
- [[Weekly previews are our own clips]]
