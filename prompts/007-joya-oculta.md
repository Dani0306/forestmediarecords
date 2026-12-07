# 007 · La joya oculta de esta semana (crate digging)

**Date:** 2026-12-04 · **Branch:** `feat/joya-oculta` · **Status:** built

## Goal
A weekly section, second on the page (right after the hero), that puts one lesser-known song from each artist in front of visitors and lets them hear about 30 seconds of it on the site, with links to the full song on Spotify and YouTube. The team picks the songs and updates them every week by editing one data file.

## Choices made by the user (2026-12-04)
- Concept: **crate digging**, picked over a jukebox, a radio dial and a simple strip.
- Title: **"La joya oculta de esta semana"** (EN "This week's hidden gem").
- Audio: **our own ~30 s clips**, not a Spotify embed.
- Placement: **the second section**, between the hero and "Lanzamientos".

## Changes while building
- The lean follows the chosen record, not a scroll timeline: on desktop all five sleeves fit in the crate with no scrolling, so a scroll-driven lean would never move. Phones still swipe, and the record nearest the middle becomes the chosen one.
- No mouse drag: the crate fits on desktop; arrows and keys cover more than five songs.
- The crate's front wall is stamped "Forest Media Récords".

- **One song a week (team, 2026-12-04, after the first build):** not one per artist. The user chose "one record, pulled out" over "this week plus past gems". The crate of sleeves (tabs, arrows, swipe) became a single stage: the week's sleeve is pulled up out of the crate as the section scrolls in (view timeline), with its details beside it. `songs` became `song`. Lowkey and Nikosan are out until they release with Forest.

- **Every Friday (user, 2026-12-04):** the header stamps "Cada viernes, una joya nueva" with a countdown to the next Friday (live on Fridays), and weeks run Friday to Thursday. The team drops files in a new inbox, `joya-semana/` (README tracked, media ignored by git and Vercel).

- **Every Thursday, not Friday (team, 2026-12-06):** "Cada jueves, una joya nueva"; weeks run Thursday to Wednesday (`RELEASE_WEEKDAY = 4`). The intro now says it's a song picked by the team, by one of our artists, worth listening to, out every Thursday ("sé el primero en descubrirla").
- **Release gate (2026-12-06):** the song appears only from 00:00 Medellín on its `from` day (`joyaLive`), so it ships early and comes out on its own; the footer link and the chat assistant follow the same rule (the assistant keeps it a surprise until then). `/preview/joya-oculta?real=1` shows the real week regardless of the date.
- **First gem:** RS el Italiano, "Messi" (from the EP "Terranova"), out Thursday 10 December: clip 1:25–1:55, cover = Spotify's 640 px copy of the artwork the team sent, story written from the team's description.

## Docs read
- `AGENTS.md`, `CLAUDE.md`, `DESIGN.md` (Sleeve Bands, Listen Button, Scroll Choreography), `data/topSongs.ts` (the `preview` field and its 15–30 s MP3 convention).
- To check before coding: MDN `HTMLMediaElement` (`preload="none"`, `play()` promise), and Next.js `next/image` in `node_modules/next/dist/docs/`.

## Code inspected
- `components/TopSongs.tsx`: one shared `Audio` element, `preload = "none"`, pauses when the tab hides, a heat line that follows playback through `requestAnimationFrame` (transform only), a spinning record while playing. This task lifts that player into a hook both sections use.
- `app/page.tsx`: order is Hero → Releases → Tiraderas…; the new section goes after `<Hero />`.
- `app/preview/lo-mas-escuchado/`: the pattern for a preview route with sample content.
- `lib/assistantContext.ts`: gets the week's picks so the chat can answer "¿cuál es la joya de esta semana?".

## Decisions and assumptions
- **Decision:** clips are MP3 files (128 kbps, mono or stereo, about 30 s, with a 1 s fade in and a 2 s fade out) in `public/joya/<week>/`, loaded only when someone presses play (`preload="none"`), about 480 KB each. **Rejected:** a Spotify embed (it looks like Spotify, and as a third-party embed it would wait for cookie consent) and Spotify Web API previews (no longer served to new apps since late 2024).
- **Decision:** extract `usePreviewPlayer()` (`lib/usePreviewPlayer.ts`) from `TopSongs.tsx` and use it in both sections, with one audio element for the whole page, so a clip in one section stops the other. **Rejected:** a second, separate player, which would let two songs play at once.
- **Decision:** the crate is a horizontal scroll-snap strip with CSS 3D leans, with no animation library. Sleeves lean back in the crate, the centred one stands up, and the chosen one is pulled up out of the crate with its record sliding out.
- **Decision:** the section is hidden while the week has no songs, like Support. It never shows placeholder songs on the live site. A preview route, `/preview/joya-oculta`, shows the design with clearly labelled sample data.
- **Decision:** no autoplay. Browsers block it, and sound should never start on its own.
- **Assumption:** no main-nav entry (the nav is full). It gets a footer link. Easy to add to the nav if wanted.
- **Assumption:** one song per artist per week, in roster order. An artist can be left out of a week.

## Files to touch
- `data/joyaOculta.ts`: create. The week (`from`, `to` dates) and one entry per artist: `artist` slug, `title`, `cover`, `clip`, `spotify`, `youtube`, optional `year`, `explicit`, and an optional `note` `{ es, en }` (the team's own line on why it's a gem; never written by me).
- `components/JoyaOculta.tsx`: create. The section.
- `lib/usePreviewPlayer.ts`: create, from `TopSongs.tsx`. `components/TopSongs.tsx`: edit to use it, with no visual change.
- `app/page.tsx`: add `<JoyaOculta />` after `<Hero />`.
- `app/preview/joya-oculta/page.tsx`: create, sample data, `noindex`.
- `app/globals.css`: crate, sleeve and record styles; reduced-motion fallbacks.
- `lib/dictionary.ts`: `joya` block (ES/EN); `components/SiteFooter.tsx`: footer link.
- `lib/assistantContext.ts`: the week's picks.
- `DESIGN.md` (new "Record Crate" component), the vault (feature note, decision note, daily, roadmap).
- `public/joya/<week>/`: covers and clips, once the team sends them.

## Requirements
1. With songs in the data, the section renders second on the page, with `id="joya"`; with none, it renders nothing.
2. The crate shows one sleeve per song: cover, the artist's name on a divider tab, and the title. Swipe, drag (mouse), the arrow buttons, or ←/→ move through it.
3. Choosing a sleeve pulls it out: its record slides out and its details show (artist, title, year, explicit tag, the team's note, a play/pause button, "Escuchar en Spotify" as the one hot action, and YouTube as steel).
4. Play starts its clip. Only one clip plays on the whole page. It stops when the tab hides, when another clip starts, or at the end. The record spins and a heat line fills with progress while it plays.
5. Each sleeve's play control has an accessible name ("Escuchar fragmento: «Title» de Artist") and `aria-pressed`. Everything works by keyboard, with visible focus.
6. A song without a clip shows only its links. A song without a cover prints its title on a steel sleeve (the "Lo más escuchado" pattern).
7. The week shows as a mono readout: "Semana del 1 al 7 de diciembre" / "Week of 1–7 December".
8. Reduced motion: no leans, no spin, no slide. Choosing a sleeve swaps the details instantly, and audio still plays.
9. 390px: no horizontal page scroll, one sleeve centred with the next ones peeking, 44px targets.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| `joya.title` | La joya oculta de esta semana | This week's hidden gem |
| `joya.intro` | Una canción de cada artista que quizá no conocías y merece tu tiempo. Escucha un fragmento aquí y la completa en Spotify. | One song from each artist you may have missed, and it deserves your time. Hear a piece here and the whole song on Spotify. |
| `joya.week` | Semana del {from} al {to} | Week of {from}–{to} |
| `joya.play` / `joya.pause` | Escuchar fragmento / Pausar | Play preview / Pause |
| `joya.spotify` / `joya.youtube` | Escuchar en Spotify / Ver en YouTube | Listen on Spotify / Watch on YouTube |
| `joya.prev` / `joya.next` | Anterior / Siguiente | Previous / Next |
| `joya.dig` | Desliza para buscar en la caja | Swipe to dig through the crate |
| `joya.sample` | Ejemplo | Sample |

## Design and motion
- **Frame:** headline stencil title (two lines on desktop, width 70) on the left, the week readout led by a hairline under it, and the intro on the right. No eyebrow.
- **The crate:** a forge-black box drawn as a steel lip along the bottom of the strip (a plate edge with grain and an anvil top rule), with the sleeves standing in it. Square sleeves (about 18rem on desktop, 62vw on phones) with 3px corners, a hairline ring and a deep drop shadow. Covers are in true colour: they are third-party artwork, like the Kick posters. The sleeves at rest lean back (`rotateX(18deg)`, perspective on the strip) and darken slightly. The one nearest the centre stands up (rotateX 0, brightness 1), driven by a scroll-driven view timeline on the strip (`animation-timeline: view(inline)`), so the lean follows the finger with no JS per frame.
- **Divider tabs:** above each sleeve, a small steel tab sticks up out of the crate with the artist's name in mono, like the dividers in a record shop crate.
- **Pulled out:** the chosen sleeve rises (translateY −2.5rem, hammer ease, 0.5s), its record slides out to the right (the Sleeve Bands vinyl, label = cover) and turns at 33⅓ rpm while playing. A 3px heat line under the crate fills with playback (transform only). The details panel beside it on desktop (under it on phones) wipes in from the top.
- **Heat as state:** only the playing sleeve glows (an ember drop under the record). Nothing glows at rest.
- **Motion budget:** the scroll-driven lean, the pull-out, the record spin and the progress line. That's all. Every one is off under reduced motion.
- **States:** empty → hidden; no clip → links only; audio error → the play button returns to rest and a steel line "No se pudo cargar el fragmento". Preview states via `/preview/joya-oculta?joya=playing|error`.

## Security, privacy and money
- No inputs, no secrets, no third-party embeds, no cookies. Clips are served from our own domain. Rights: the songs belong to the label's artists. Clips are short promotional previews, and the team confirms they're cleared.

## Cost impact
- None. Each clip is about 480 KB and loads only on play; covers go through `next/image`.

## Content needed from the team (per week)
For each artist: the song title, the audio file (any format; I cut the clip) and **where the 30 s should start** (or "the best part"), the cover (or the Spotify link, and I take its 640 px artwork), the Spotify and YouTube links, and optionally one line on why it's the gem. Plus the week's dates.

## Vault updates
- `docs/Features/Joya oculta.md` (new, linked from `docs/Home.md` as section 2), `docs/Decisions/Weekly previews are our own clips.md`, daily note, roadmap, `DESIGN.md`.

## Acceptance criteria
- [ ] Second on the page with real data; absent with an empty week.
- [ ] Swipe, drag, arrows and keys move through the crate; choosing pulls the sleeve out.
- [ ] One clip at a time across the page (including "Lo más escuchado"); stops on tab hide.
- [ ] Reduced motion, phone and desktop, ES/EN checked; the `/preview/joya-oculta` states work.
- [ ] "Lo más escuchado" looks and behaves the same after the hook extraction.

## Checks
- [ ] `npx tsc --noEmit`, `npm run lint` (changed files), `npm run build`
- [ ] Click-through on `/preview/joya-oculta` at 390px and 1440px, ES/EN, reduced motion; impeccable detector
- [ ] `npm run build && npm start` (high on the page: check it doesn't slow the first screen)
- [ ] Vault check

## Manual test steps
1. `npm run dev`, open `http://localhost:3000/preview/joya-oculta`.
2. Swipe or drag through the crate, then use the arrows and ←/→.
3. Choose a sleeve, press play, then start a clip in "Lo más escuchado": the first one stops.
4. Switch tabs while a clip plays: it pauses.
5. `?joya=error`; EN toggle; 390px; reduced motion on.
