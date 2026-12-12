# 013 · F.M.R hero back, stripped down; the Mundial de Tiraderas moves into the Kick section

**Date:** 2026-12-11 · **Branch:** `feat/fmr-hero-tiraderas-kick` · **Status:** built

## Goal
The first screen goes back to the F.M.R video, with almost nothing over it: an "Out now" heading, a small glass panel that sends people to watch the video on YouTube and listen on Spotify, and the "Forma parte de Forest Media Récords" button. The Mundial de Tiraderas becomes the latest event in "Lo más reciente en Kick": a short summary of the tournament, with soyjosema named champion.

## Docs read
- `AGENTS.md`, `CLAUDE.md`, `DESIGN.md` (Release Takeover, Kick Showcase, glass only over photo or video).
- `prompts/009-lo-mas-reciente-en-kick.md`: the Kick section leads with `editions[0]`. Futuras Promesas 4 gets its case board, and any newer edition gets the poster showcase.

## Code inspected
- `components/Hero.tsx`:
  - Today the champion hero shows (`championOn()` until `grandFinal.championHeroUntil` = Sun 13 Dec 23:59). After that, `ReleaseTakeover` runs: the F.M.R video loop, then a cover sleeve with a turning record and a "Ya disponible" stamp.
  - The rest of the release takeover: "Forest Media Récords presenta", the title, `VideoCountdown`, "Lo más nuevo de Forest Media Récords", the artist line, a note, Spotify (hot), the join button, "Ver toda la agenda" and the heat strip for the next event.
- `data/releases.ts`: F.M.R has `heroVideo`, `videoUrl` (https://youtu.be/QntWZdZp7Ns) and `spotify`.
- `data/tiraderas.ts`: facts for the summary:
  - host LeoLugoLive, six competitors, judges Jaycol, Trianiss and LeoLugoLive, scored on lyrics, rhythm and creativity;
  - the round results, the semifinals (soyjosema beat Pablomeji4, Coptero beat Cuartiz), champion soyjosema;
  - prize $500.000.
- `data/events.ts`: round dates (face off 23 Oct … final Thu 10 Dec, 9 PM). `tiraderas-final` is still `main: true` (it no longer leads because the event is over).
- `data/kick.ts` + `components/KickSection.tsx`: a `mundial-tiraderas` edition already exists ("Face off", 23 Oct, no posters) in third place.

## Decisions and assumptions
- **Decision:** end the champion hero now by moving `championHeroUntil` to 2026-12-11 00:00, and set `tiraderas-final` back to `main: false`. **Rejected:** deleting `ChampionTakeover`. It stays as code in case of a future champion; it just doesn't show.
- **Decision:** rewrite the copy side of `ReleaseTakeover` and keep its video background and scrims as they are.
  - The cover sleeve, record and stamp go, along with "presenta", the countdown, "Lo más nuevo…", the note, "Ver toda la agenda" and the next-event strip.
  - **What stays:**
    - an h1 "Out now" (huge stencil);
    - one glass panel over the video with the song (title "F.M.R" plus the line "Lentino × RS el Italiano") and two buttons: "Ver el video en YouTube" (hot) and "Escuchar en Spotify" (steel);
    - under it, the join button (steel).
  - **Rejected:** a panel with no song name. "Go watch it" has to say what "it" is, and the title is one line.
- **Assumption:** "Out now" stays in English in both languages, as you wrote it (it reads as a release stamp). If you want Spanish: "Ya disponible".
- **Decision:** the Mundial de Tiraderas goes to the top of `editions` in `data/kick.ts`, so it is the latest Kick event. The existing "Face off" entry becomes the whole tournament:
  - edition "2026", date of the final, winner soyjosema, the six names;
  - a new optional `summary` field (ES/EN) that the showcase prints under the meta line;
  - posters: soyjosema's photo (label "Campeón") in front, and the official final flyer (`final-story-v4.webp`, label "Gran final") behind.
  - **Rejected:** bringing back the old Tiraderas section (bracket, judges, poll). You asked for it inside the Kick section, as a summary.
- **Consequence:** the Futuras Promesas 4 case board only shows while FP4 is the latest edition (decision in prompt 009). With the Mundial on top, the board leaves the page and FP4 stays in the list as an older edition. Old `#futuras-promesas` links then land at the top of the page.
- **Assumption:** the winner link goes to soyjosema's Kick channel. Today the showcase links winners to Instagram with an Instagram icon, so I'll add an optional `winnerLink` kind (Kick or Instagram) and use the Kick icon here.

## Files to touch
- `components/Hero.tsx`: rewrite the copy side of `ReleaseTakeover`.
- `data/tiraderas.ts`: `championHeroUntil`.
- `data/events.ts`: `main: false` on the final.
- `data/kick.ts`:
  - `summary?` and `winnerKind?` on `KickEdition`;
  - the Mundial entry rewritten and moved to the top.
- `components/KickSection.tsx`: print `summary`; use the Kick or Instagram icon for the winner link.
- `lib/dictionary.ts`: `hero.outNow`, `hero.releaseWatch` (ES/EN). The existing `releaseListen` and `ctaJoin` are reused.
- `lib/assistantContext.ts`: the Tiraderas line (the summary and champion are in "Lo más reciente en Kick"; the hero is F.M.R again).
- `DESIGN.md` (Release Takeover), vault: `docs/Features/Hero.md`, `docs/Features/Mundial de Tiraderas.md`, `docs/Features/Kick section.md`, `docs/Home.md`, roadmap (tick "F.M.R video back / champion as a section"), daily note.

## Requirements
1. The live hero shows the F.M.R loop with only: "Out now", the panel (F.M.R · Lentino × RS el Italiano, "Ver el video en YouTube" → `videoUrl`, "Escuchar en Spotify" → `listenUrl(r)`), and "Forma parte de Forest Media Récords".
2. No champion hero, no countdown, no cover or record, no next-event strip, no "Ver toda la agenda".
3. "Lo más reciente en Kick" leads with "Mundial de Tiraderas 2026":
   - the meta line, the summary, the winner soyjosema (linked to his Kick channel) and the six names, with the champion in ember;
   - his photo and the final flyer as the pinned prints.
   - Upcoming streams and channels follow as today.
4. Phone (390 px) and desktop, ES/EN, no horizontal scroll; reduced motion leaves the video on its poster.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| `hero.outNow` | Out now | Out now |
| `hero.releaseWatch` | Ver el video en YouTube | Watch the video on YouTube |
| `kick` edition `format` | Torneo de tiraderas en Kick | Tiraderas tournament on Kick |
| `kick` edition `when` | Gran final · 10 de diciembre | Grand final · December 10 |
| `kick` edition `summary` | Seis streamers se enfrentaron en tiraderas en Kick, con LeoLugoLive como anfitrión y Jaycol, Trianiss y LeoLugoLive en el jurado, que calificó letra, ritmo y creatividad. Tras el sorteo, el face off y dos rondas de duelos, soyjosema le ganó a Pablomeji4 y Coptero a Cuartiz en las semifinales. En la gran final del jueves 10 de diciembre, soyjosema le ganó a Coptero y se coronó campeón del Mundial de Tiraderas 2026. | Six streamers faced off in tiraderas (diss tracks) on Kick, hosted by LeoLugoLive, with Jaycol, Trianiss and LeoLugoLive on the panel scoring lyrics, rhythm and creativity. After the draw, the face off and two rounds of duels, soyjosema beat Pablomeji4 and Coptero beat Cuartiz in the semifinals. In the grand final on Thursday 10 December, soyjosema beat Coptero and was crowned 2026 Mundial de Tiraderas champion. |
| poster labels | Campeón · Gran final | Champion · Grand final |

## Design and motion
- **Hero layout:**
  - **Phone:** the content sits at the bottom over the existing scrim.
  - **Desktop:** it sits bottom-left (the video's right side stays clear).
- **Hero elements:**
  - "Out now": stencil, `clamp(4rem,12vw,9rem)`, with the existing `win-name` strike-in.
  - The panel: glass over the video (`backdrop-blur`, forge at ~55 %, an iron/15 border, 3 px radius), with a mono song line and the two buttons.
  - The join button sits under the panel.
  - One hot button only: YouTube, since the video is what's playing behind.
- **Kick:** no new pieces. The showcase gains one body paragraph (`max-w-[34rem]`, iron/85).

## Security, privacy and money
- None.

## Cost impact
- None. The hero gets lighter (no cover image and no record).

## Vault updates
- Hero, Mundial de Tiraderas and Kick section notes; Home; Roadmap; daily note.

## Acceptance criteria
- [ ] The live hero matches requirement 1, in ES and EN, on phone and desktop.
- [ ] The Kick section leads with the Mundial and its summary; soyjosema is named champion.
- [ ] tsc, lint and build pass.

## Checks
- `npx tsc --noEmit`, `npx eslint app components data lib`, `npm run build`; Playwright click-through at 390 and 1440 px in ES and EN; reduced motion; vault check.

## Manual test steps
1. `npm run dev`, open `http://localhost:3000`: the F.M.R video with "Out now", the panel and the join button.
2. Tap "Ver el video en YouTube" and "Escuchar en Spotify" (they open in new tabs).
3. Scroll to "Lo más reciente en Kick" (`/#kick`): the Mundial de Tiraderas 2026, its summary, soyjosema as champion.
4. Switch to EN and repeat. Turn on reduced motion: the video rests on its poster.
