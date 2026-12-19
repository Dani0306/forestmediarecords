# 016 · "Feliz Navidad" hero

**Date:** 2026-12-19 · **Branch:** `feat/feliz-navidad-hero` · **Status:** built

## Goal
RS el Italiano's new song, "Feliz Navidad" (Freestyle), leads the first screen: an ~8 s loop of its video, the cover, the title, one YouTube button and a one-line poll. Nothing else, so the music leads.

## Docs read
- `design-taste-frontend` skill and its `layout-v4.md`: the hero alone on the first screen, two hero actions at most, one entrance on load.
- YouTube oEmbed for `KU_zD5aoj6o`: title "Feliz navidad (Freestyle) - RS EL ITALIANO", on the artist's channel.
- `docs/Features/Hero.md`, `docs/Daily/2026-12-17.md`, `2026-12-18.md`.

## Code inspected
- `components/Hero.tsx`: `ReleaseTakeover` (the F.M.R hero) and the order main event > thanks > champion > release.
- `components/joya/Poll.tsx`, `lib/joyaVote.ts`, `app/api/event-vote/route.ts`: the 1-to-10 poll, reused.
- `data/releases.ts` (`heroRelease`), `data/events.ts` (`thanksUntil`), `data/trending.ts` (FMR Club card → `#top`), `lib/assistantContext.ts`, `data/legal.ts`.

## Decisions and assumptions
- **Decision:** a loop cut from three clean shots of the final video (tree with the goats, balcony, tree with the panetón and the candle), cut to cut. **Rejected:** 8 s in a row from the video: every such stretch carries a swearing sign, a celebrity meme or on-screen text that would fight the title.
- **Decision:** RS stands on the right in all three shots, so the copy sits at the left and nothing covers his face.
- **Decision:** the poll becomes one line of ten keys (`variant="line"` of the same `Poll`). **Rejected:** the three band plates of the song of the week, which take as much room as the rest of the hero together.
- **Decision:** votes go to a new `/api/release-vote`, sharing one server module with `/api/event-vote`. **Rejected:** a third copy of the same route.
- **Decision:** the FMR Club thank-you hero and its vote end now (`thanksUntil` in the past) instead of on 25 December. Its votes stay stored. **Rejected:** keeping the vote open with no place on the page to reach it.
- **Assumption:** the link loses its `list=…&start_radio=1` part, which would open a radio mix beside the video.
- **Assumption:** no end date: the song leads until `heroRelease` changes.

## Files to touch
- `public/hero/hero-feliz-navidad.{mp4,webm}` + poster, `public/releases/feliz-navidad-cover.webp`: create.
- `data/releases.ts`: the release, `heroRelease = "feliz-navidad"`.
- `components/SongHero.tsx`: create; `components/Hero.tsx`: dispatch to it.
- `components/joya/Poll.tsx`: `variant="line"`. `lib/joyaVote.ts`: `RELEASE_API`.
- `lib/scorePoll.ts`: create (shared server logic); `app/api/event-vote/route.ts`: use it; `app/api/release-vote/route.ts`: create.
- `app/preview/feliz-navidad/page.tsx`: create (dev only, poll states).
- `data/events.ts`, `data/trending.ts`, `lib/assistantContext.ts`, `data/legal.ts`, `lib/dictionary.ts`.

## Requirements
1. The first screen shows only: cover, "Feliz Navidad", "RS el Italiano", "Ver en YouTube", the poll line and "Forma parte de Forest Media Récords".
2. Everything fits in the first screen at 1440×900, 1280×720, 768×1024 and 390×844.
3. One vote per browser; the results appear only after voting.
4. The F.M.R release stays in the data; setting `heroRelease` back to `"fmr"` restores its hero.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| h1 (data) | Feliz Navidad | Feliz Navidad |
| `hero.songPoll.question` | Califícala del 1 al 10 | Rate it from 1 to 10 |
| `hero.ctaYouTube` (exists) | Ver en YouTube | Watch on YouTube |

## Design and motion
- Full-bleed loop, dark only at the left and the bottom. Cover beside the title from 640px, above it on phones. One hot button (YouTube); the join button is the quiet one.
- Enters once on load: cover, title, then the rest. Reduced motion: no entrance, and the loop rests on its poster.
- Poll previews: `/preview/feliz-navidad?poll=open|sending|voted|already|error|limit`.

## Security, privacy and money
- Same store, cookie (`fmr_voter`), per-network cap and honeypot as the other polls. `data/legal.ts` names the new poll.

## Cost impact
- None beyond a few Upstash commands per vote.

## Vault updates
- `docs/Features/Hero.md`, `Trending.md`, `Legal pages.md`, today's daily note, `CLAUDE.md` (hero media).

## Acceptance criteria
- [x] The requirements above hold, in ES and EN, with no horizontal scroll and no console errors.

## Checks
- [x] `npx tsc --noEmit`, `npx eslint app components data lib`, `npm run build`
- [x] Phone and desktop, ES and EN, reduced motion, every poll state

## Manual test steps
1. `npm run dev`, open `/` and `/preview/feliz-navidad?poll=voted`.
