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

- **Every Thursday** a new gem comes out (from the team, 2026-12-06; it was Friday until then). The header says it ("Cada jueves, una joya nueva") and counts down to the next Thursday in Medellín time ("Próxima joya · jueves 10 de diciembre · en 3 días"; "Hoy sale la joya de la semana" on the day, live heat). A week runs Thursday to Wednesday (`from`/`to`; `RELEASE_WEEKDAY` in `data/joyaOculta.ts`). The intro explains it: a song picked by the team, by one of our artists, worth listening to, out every Thursday, "sé el primero en descubrirla".
- **Release gate**: the song shows only from 00:00 Medellín on its `from` Thursday (`joyaLive`), so it can ship early and appears on its own; until then the section isn't rendered, the footer has no link, and the chat assistant keeps the song a surprise (it only says when the next one comes out). Check the real week before its day at `/preview/joya-oculta?real=1`.
- **Current gem (second, from Thursday 10 December)**: Lentino, **"Vista Medallo"** (the cover and the YouTube video both print "Vista Medallo"; the team had written "Visita"). **Not on Spotify: YouTube only**, so the YouTube link is the section's one hot button (and the story image says "Escúchala en YouTube"). Week 10–16 December; the next is Thursday 17. Clip = 1:28.5 → 1:58.5 of the full song, chosen by Claude (loudest stretch, a hit at 1:29.5 after a quiet gap; the team gave no start time); the cover (794×672) was cropped to a centred square. No year, explicit flag or story note: none given. Last week's files (Messi) went to the Trash.
- **First gem (past)**: RS el Italiano, **"Messi"**, from the EP "Terranova". Planned for Thursday 10 December, then **released early on Sunday 6 December** at the team's request; it runs until Wednesday 16 ("Semana del 6 al 16 de diciembre"), and **from Thursday 17 December** every gem comes out on a Thursday. Files in `2026-12-06/` (removed) (removed 2026-12-10): clip 1:25–1:55 (`messi-fragmento.mp3`, 30 s, 481 KB) and `messi-cover.webp` (Spotify's 640 px copy of the artwork the team sent at 300 px); story cover `assets/story/cover.jpg` (`from` 2026-12-06). Explicit (Parental Advisory on the cover); YouTube link cleaned of its radio-mix parameters. The story was written from the team's description.
- **Countdown** (`nextRelease`): "Hoy sale la joya de la semana" on the week's `from` day; then it counts to the day after the week's `to` (so a longer week counts to its real end); with no running week, to the next Thursday.
- **Inbox `joya-semana/`** (repo root, outside `public/`): the team drops `portada.*` and `fragmento.*` (or the full song as `cancion.*` plus the start time) and asks Claude to "procesa la joya de la semana"; Claude writes the WebP cover and the ~30 s MP3 into a folder named after that Friday inside public/joya and updates the data. Only its `README.md` is in git; the folder is in `.vercelignore`.
- **Hidden while `song` is `null`**: no placeholder song on the live site. Review the design at `/preview/joya-oculta` (`npm run dev`; `?joya=playing`, `?joya=error`, `?cover=none`, `?clip=none`). Its test tone lives in `public/joya/_sample/` (git-ignored).
- **Weekly update** (the doc comment in `data/joyaOculta.ts`): set `from`/`to`, replace `song`, put the cover and clip in a folder named after `from` inside public/joya, delete last week's folder.
- **Clips**: our own MP3s (~30 s, 1 s fade in, 2 s fade out, 128 kbps), loaded only on play. One page-wide player (`usePreviewPlayer`), shared with [[Top songs]], so a clip anywhere stops the other. It pauses when the tab hides.
- The footer links to it while there is a song. The [[Chat assistant]] knows the week's pick (`joyaInfo()`).
- History: first built 2026-12-04 as a crate of one song per artist (the user's pick of four concepts); the same day the team made it **one song a week**, so the crate became the stage the one record is pulled out of (the user's pick over "this week plus past gems").

- **Share to an Instagram story** (2026-12-06, `prompts/008-joya-instagram-story.md`): "Compartir en historia" in the action row (`components/joya/ShareStory.tsx`). **One tap** (since the team's change, 2026-12-06): the story image is loaded into memory while the button is on screen (browsers that can share files only), so the tap calls `navigator.share({ files })` at once and the phone's share menu opens; the visitor picks Instagram → Historia. No Spotify link is copied or suggested any more (the team asked to remove that step): websites can't attach links to stories ([[Stories are shared as an image, the visitor adds the link]]), and the story carries "Escúchala en Spotify" and the site. If the image isn't ready, the tap opens a panel with "Compartir imagen" (a second tap); without file sharing (desktop, in-app browsers) the panel shows the image to press and hold and "Descargar imagen". The image is `/joya/story/es|en` (`app/joya/story/[lang]/route.tsx`, `next/og`, prerendered at build, ~570 KB PNG), with fonts in `assets/fonts/` (Latin subsets, OFL) and the cover at the fixed path `assets/story/cover.jpg` (its `from` in `cover.json`; on a mismatch the story prints the title). Preview states: `/preview/joya-oculta?real=1&share=open|ready|unsupported|error`. Since 2026-12-07 the image's headline is the poll question, "¿Ya calificaste la canción de la semana en FMR?" (EN "Have you rated the song of the week on FMR?"), with "La joya" on the date line.

- **Poll** (2026-12-06, `prompts/011-joya-poll.md`): "¿Qué te pareció «…»?" with Buena · Regular · Mala under the song (`components/joya/Poll.tsx`, `lib/joyaVote.ts`, `app/api/joya-vote/route.ts`). One vote per browser, enforced on the server: an httpOnly `fmr_voter` cookie (a random id, a year) and `SET NX` on `joya:<week>:voter:<id>` (60 days); a backstop of 30 new votes per network per week (SHA-256 of address + week, 8 days); honeypot. Results (`joya:<week>:tally`) are shown only after voting. Needs the Upstash store (`KV_REST_API_*` or `UPSTASH_REDIS_REST_*`); without it the poll is hidden. Tested against an in-memory stand-in (first vote, repeat 409, new browser, cap at the 31st, bad input). Previews: `/preview/joya-oculta?poll=open|sending|voted|already|error|limit`. Decision: [[One vote per browser, checked on the server]]. **Since 2026-12-07 a score from 1 to 10** (the team found "Regular" and "Mala" too harsh): bands "No me llega" 1–3, "Buena" 4–7, "Palo" 8–10 (EN "Not feeling it", "Good", "Banger"); results show the average out of 10, a verdict line for the leading band ("El 63% de quienes votaron dice que es PALO"; a tie goes to the higher band) and the split by band. **Redesigned the same day ("Marcador", picked from three directions):** the numbers sit inside three band plates; results show the average as a stamped numeral, a shorter verdict ("El 63% dice que es PALO") with one count line, and the same plates holding each band's share, the leading one lit. The "why" line and the per-band rows are gone. Scores live under `joya:v2:<week>:…`; the few Buena/Regular/Mala test votes stay under the old keys and are ignored, so testers can vote again once. **Share link (2026-12-09):** `forestmediarecords.com/votar` redirects to `/#votar`, the poll's anchor in the song section (`components/JoyaOculta.tsx`); redirect in `next.config.ts`. The poll re-aims once when it appears, because the page shifts while it loads.

## Open issues
- [ ] Connect Upstash Redis in Vercel so the poll appears (also shares the Tiraderas winners)
- [x] The first week's song: RS el Italiano, "Messi", out Thursday 10 December (2026-12-06)
- [x] Share to Instagram stories (built 2026-12-06)
- [ ] Test the share on a real iPhone (Safari), an Android phone (Chrome) and inside Instagram's in-app browser
- [ ] Confirm the clips are cleared for promotional use (the artists' own songs)
- [ ] Main-nav entry, if wanted (footer only for now)

## Decisions
- [[Weekly previews are our own clips]]
