---
type: feature
status: built
date: 2026-10-05
code: "components/Hero.tsx"
tags:
  - feature
related:
  - "[[Main and secondary events]]"
  - "[[Hero video replaces forge bar]]"
  - "[[Performance pass]]"
  - "[[Hero video loop without controls]]"
---

# Hero

**Code:** `components/Hero.tsx`

## What it does
Full-viewport opening.
- **Background**: `hero-fmr.mp4` (now in `source/hero-fmr/`) + `hero/hero-fmr.webm` (since 2026-10-20: a new 16:9 studio clip of RS el Italiano, 1024×576, 16.6 s, supplied by the team as `source/hero/poster1-lentino.webm`, which replaced the first 9 s version, `poster.webm`; replaced the 4:3 `videoloop-renzo.*` of 2026-10-09), a loop of the company's latest productions (muted, no controls by design, poster `hero/hero-fmr-poster.webp`). Crop: `object-[50%_30%]` on phones (a narrow slice of the 16:9 frame; he stays in it for almost the whole clip) and `52% 40%` from 1024px, dark scrims, pauses when off-screen; reduced motion shows the poster.
- **Left**: stencil headline (copy key `hero.lines`, now "Forest / Media / Récords"), lede, hot button "Forma parte de Forest Media Récords" (`hero.ctaJoin` → `#demos`) and steel "Ver en YouTube" with the YouTube mark (`hero.ctaYouTube` → the label channel youtube.com/@forestmediarecords from `site.socials`; was "Ver en Kick" until 2026-10-13).
- **Event takeover** (2026-10-07): while a `main: true` event is upcoming or live, the whole first screen becomes that event: poster whole on the left over its own blurred glow, "Forest Media Récords presenta", huge title, Hoy/Mañana chip, a giant four-cell countdown (EN VIVO when live), and Ver en Kick / Agregar al calendario / Ver toda la agenda. With no main event the video hero (left column only) comes back.
- **Scroll**: as the hero leaves, the video pushes in slightly and the headline column lifts and fades (CSS view timeline).
- **Secondary strip** (on since 2026-10-08): the soonest upcoming `main: false` event along a heat line at the bottom of the first screen, in both hero modes (video hero and event takeover): state, date, title, meta, live countdown, sample tag, action. Not rendered when there is no secondary event.

## Open issues

## Decisions
[[Main and secondary events]], [[Hero video replaces forge bar]], [[Performance pass]], [[Hero video loop without controls]]

## 2026-10-22: new loop, AV1 first
The hero plays the team's `poster.mov` (8 s, 1024×576), re-encoded without audio: AV1 WebM (~420 KB, first `<source>` with an AV1 `codecs` hint) then H.264 MP4 (~600 KB). The original was 1.07 MB. Crop `object-[40%_30%]` on phones (he sits left of centre), `lg:object-[0%_40%]` on desktop. Higher sharpness needs a higher-resolution source (1024 px wide is upscaled on big screens). Old loop: `source/hero/previous-hero-loop/`.

**Quality bump (2026-10-22):** after comparing sharper-upscale variants (about 1 MB, barely visible gain) the loop went to AV1 CRF 26 (~700 KB) and H.264 CRF 21 (~780 KB), still 1024×576. A real step up needs a 1080p export of the clip.

## Live button (2026-10-23)

At zero the takeover swaps the countdown for `LiveBlock` ("En vivo" + a big "Ver en vivo" button to the event link, or Kick for streams). It stays until the event ends (`eventEnd`).

## New loop from the FMR shoot (2026-10-24)

The hero now plays the team's new `poster.mov` (4K HEVC 10-bit, 10.5 s, flat log-style footage of RS el Italiano and Lentino on the "FMR" shoot). Graded (the source sat in luma 72-128, so levels 0.26-0.68, gamma 1.25, saturation 1.25), denoised (`hqdn3d=4:4:8:8`, night noise costs bytes) and scaled to 1280×720, trimmed to 10 s. AV1 WebM CRF 40 preset 2 (~1.3 MB, VMAF ~86) first, then H.264 CRF 28 (~1.5 MB) for older iPhones and Safari. The same quality needs about 2 MB in H.264. Heavier than the old 700 KB loop because the footage is noisy and handheld. Files renamed `hero-fmr.*` so cached visitors get the new clip. Crop `object-[48%_30%]` on phones, `lg:object-[50%_40%]`. The 74 MB original lives in git-ignored `marketing/hero-source/`; the previous Lentino loop in `source/hero/previous-hero-loop-lentino-poster/`.

## Shortcuts on the video hero (2026-10-26)
So visitors find the key actions without covering the loop (`components/Hero.tsx`, copy in `hero.quick` and `hero.newMusic`):
- A small pill above the title, "Nuevo en Spotify · Coronao · La Vuelta" (titles from `data/releases.ts`), links to `#lanzamientos` (since 2026-12-06, when [[Releases]] left the page: `#tendencia`, where F.M.R has its Spotify card). Hidden when there are no releases.
- A hairline strip along the bottom edge, text only, no panels: Escucha lo nuevo, Ver la agenda, Mundial de Tiraderas, Reserva el estudio. Order is priority. Four columns from 768px; on phones a snap-scrolling row.
- The existing "Forma parte" and YouTube buttons stay. The main-event takeover (when an event is on) has its own actions and does not show the strip.

- 2026-11-15: **Welcome takeover** (`data/welcome.ts`): a new artist leads the first screen for a window, below a main event and above the winner takeover. Copy in `hero.welcome*`.

- 2026-11-19: the video hero's background is now Leykan × "Por Deporte" (`hero-deporte.webm/.mp4`, 6.6 s, silent, watermark cropped). The FMR loop is parked in `source/hero-fmr/`. The welcome takeover (until 22 Nov) still covers it.

- 2026-11-20: **Release takeover** for "F.M.R" (`heroRelease` in `data/releases.ts`); it covers the Por Deporte video until `heroRelease` is set to "".

- 2026-11-21: the release takeover announces the official F.M.R video as "Muy pronto" (no countdown) via `videoSoon` in `data/releases.ts`.

- 2026-11-22: the release takeover counts down to the F.M.R video premiere (`videoAt`), then flips to "Ya disponible" with a link (`videoUrl`, else the YouTube channel).

- 2026-11-22: release takeover background can be a video loop (`heroVideo` on the release); F.M.R uses a 9.8 s cut of the official video.
- 2026-11-29: `posterLead: true` on an event makes its poster the priority of the takeover (`.takeover-poster-lead`: 70svh tall on phones, `100svh - 10rem` on desktop). First used by the Tiraderas grand final's 9:16 story. See [[2026-11-29]].
- 2026-11-29 (evening): the Tiraderas final left the hero (`main: false` on `tiraderas-final`); the F.M.R release takeover leads again. `posterLead` stays in the code for when the final comes back.
- 2026-12-11 (team): the champion hero ended early (`grandFinal.championHeroUntil` moved to 11 Dec 00:00; `tiraderas-final` back to `main: false`) and the F.M.R release takeover is back, stripped down (`prompts/013-fmr-hero-out-now-and-tiraderas-in-kick.md`): the video loop, "Out now", one glass panel with "Ver el video en YouTube" (hot) and "Escuchar en Spotify", and the join button. The cover sleeve, record, stamp, countdown, lede, agenda link and next-event strip are gone.
- 2026-12-15 (team): **FMR Club leads the hero** (`prompts/014-fmr-club-hero.md`), the label's first official event (17 Dec, 9 PM, KHORA PERREO). New stripped-down mode for main events with `heroVideo` (`VideoEventTakeover`): the F.M.R loop, the poster whole, the date line, the countdown, "Agregar al calendario" and the join button. At zero the clock becomes "En vivo"; 2 h later (no end time given) the F.M.R release takeover returns by itself.
- 2026-12-15 (later, team): FMR Club gets a hero of its own with no images or video (`components/ClubHero.tsx`, `customHero: "fmr-club"`, `prompts/015-fmr-club-type-hero.md`): the name edge to edge in black on an ember plate, the countdown on black under it, the address linked to Google Maps. It replaces the poster-over-video mode from that morning (`VideoEventTakeover` and `heroVideo` are gone from the code). At the start time the clock becomes "Ya empezó". When the event ends the F.M.R release takeover returns. The poster stays in [[Agenda]] and [[Trending]].
- 2026-12-15 (evening, team): the event poster joins the FMR Club hero, at the right across both plates on desktop and beside the date on phones. Still no video.
- 2026-12-18 (team): FMR Club happened and was a success. Until 25 Dec 00:00 (`thanksUntil` in `data/events.ts`, chosen without the team: a week) the same hero thanks everyone who came ("Gracias a todos por venir") and asks "¿Qué tal estuvo FMR Club?" on the 1-to-10 model of the song poll ("No me llegó" 1–3, "Buena" 4–7, "Palo" 8–10). The vote goes to `app/api/event-vote/route.ts` (Upstash, one vote per browser, results only after voting). Preview: `/preview/club-thanks?poll=open|sending|voted|already|error|limit`. After the window the F.M.R release takeover returns.

## "Feliz Navidad": the song-first hero (2026-12-19)
RS el Italiano's "Feliz Navidad" (Freestyle) leads the first screen (`heroRelease = "feliz-navidad"`, `minimal: true`), in `components/SongHero.tsx`. The team asked for as little as possible so the music leads: loop, cover, title, artist, "Ver en YouTube", a one-line poll and the join button.
- **Loop**: 8.2 s in three shots without meme signs or swearing (64.63–67.03, 16.2–19.83, 11.63–13.77 s of the final video). `hero-feliz-navidad.*` (1600×900 AV1 1.4 MB, 1280×720 H.264 1.6 MB) and `hero-feliz-navidad-tall.*` (720×1080, 0.75 / 1.5 MB), the same edit reframed on him for phones and upright tablets. `components/LoopVideo.tsx` picks the cut.
- **Poll**: `Poll` with `line`: "Califícala del 1 al 10", ten keys in a row, then the average, the count and your vote. Route `app/api/release-vote/route.ts`, open while the song is `heroRelease`. It and the FMR Club poll share `lib/scorePoll.ts`.
- **YouTube link** without the radio-mix parameters the team pasted. No Spotify link given.
- **FMR Club's thank-you hero ended early** (`thanksUntil` 2026-12-19 noon instead of 25 Dec), and its vote with it; the votes stay in the store.
- **To go back to F.M.R**: restore its cover and loop from git (before 2026-12-19) and set `heroRelease = "fmr"`. Preview: `/preview/feliz-navidad?poll=open|sending|voted|already|error|limit`.

- 2026-12-19 ([[Home led by two actions, no permanent Kick content]]): the video hero's "Nuevo en Spotify" pill and the links to removed sections are gone; "Ver toda la agenda" shows only with an upcoming event. Every mode leaves room for the phone bar (`.hero-gutter`).
- 2026-12-19: the "Feliz Navidad" hero is the **default design** for every song and event (Daniel). The reusable brief, with reference screenshots, is `prompts/hero-design.md`. Events still use their older heroes in the code until the next one is built.
- 2026-12-19: unused media left the repo. With no lead release, the video hero plays the newest release's loop instead of "Por Deporte", whose files are gone with the F.M.R ones.
- 2026-12-21 ([[Hero]], `prompts/018-clase-sport-listening-party.md`): Leykan × Proxxent's "Clase Sport" listening party (Tue 22 Dec, 8 PM, Caudillo Bar, Sabaneta) leads in the default hero, the first event to do so: `EventHero` in `components/SongHero.tsx` shares one layout with the song hero. Background: Leykan's photo on the black car (`heroPhoto`, wide and tall cuts), flyer as the cover, "Agregar al calendario", and an RSVP ("¿Vas a estar con nosotros?", `components/RsvpLine.tsx`, `app/api/event-rsvp/route.ts`; the 1-to-N poll logic in `lib/scorePoll.ts` now takes the number of answers). No end time given: "Feliz Navidad" returns at 10 PM.
- 2026-12-21 (later, at Daniel's request): **the flyer leads the "Clase Sport" hero**, not Leykan's photo. `posterLead: true` on the event puts the whole flyer in the artist's place (all the room above the buttons on phones; tall at the right from 1024px) over a glow made from the flyer; the small cover, the photo and its two crops are gone. The title and tagline show only from 1024px (screen readers always get the title). Smallest phones (360×640) show the flyer at about 108×192: whole, but small; it opens full size when tapped.
- 2026-12-24: **Christmas greeting** (`data/greeting.ts`, `GreetingHero` in `components/SongHero.tsx`, `prompts/019-christmas-greeting-hero.md`): the visualizer of Leykan's EP "Clase Sport" shown whole, "Forest Media Récords les desea una feliz Navidad", a thank-you line and "Escuchar en Spotify" to the EP. Until 1 January 2027, 00:00; then "Feliz Navidad" and its poll return.
- 2026-12-24 (later, Daniel): the greeting has **a design of its own**, a one-off outside `prompts/hero-design.md`: `components/ChristmasHero.tsx` + `.xmas-*` in `app/globals.css`. Type edge to edge (each line's size is measured for its words, in both languages), a Santa hat that drops onto the first letter, Leykan on the car with no frame and the song titles beside him (left out on phones under 800px tall). Pictures in `public/hero/christmas/`; tapping the scene opens the whole visualizer. Same texts, link and end date (`data/greeting.ts`). After 1 January the component, its CSS and its pictures can go.
