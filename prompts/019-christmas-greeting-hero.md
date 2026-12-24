# 019 · Christmas greeting hero with Leykan's EP visualizer

**Date:** 2026-12-24 · **Branch:** `feat/christmas-greeting-hero` · **Status:** built

## Goal
The first screen shows Leykan's EP visualizer, whole and large, with the label's Christmas greeting as the heading and a short thank-you under it.

## Docs read
- `prompts/hero-design.md` (flyer-first version), `docs/Features/Hero.md`.
- The visualizer: `~/Downloads/leykan-visualizer.jpg` (1220×1566). It prints five tracks (Clase Sport, Perdona mis pecados ft. Feeldalove, B4byface, Nada personal, Santo ft. T-Onthebeat) and "X Deporte".

## Code inspected
- `components/SongHero.tsx`: `Layout` with `poster` shows a whole picture over its own glow. It puts every title word on its own line and hides the title on phones.
- `components/Hero.tsx`: a main event leads, then a finished event's thanks, then the release.

## Decisions and assumptions
- **Decision:** reuse the flyer-first layout with a new `greeting` heading: visible on phones, balanced over several lines, smaller than a song title. **Rejected:** a separate hero component, and a crop of the visualizer (it would cut the tracklist).
- **Decision:** the greeting is dated content in `data/greeting.ts` (image, texts, link, `until`). It sits below a main event and above the release, so "Feliz Navidad" returns by itself.
- **Decision:** the heading spells the brand "Récords", with its accent.
- **Decision:** the hot button is "Escuchar en Spotify", to the EP (link from Daniel on approval).
- **Assumption:** no poll: a greeting asks nothing. The "Feliz Navidad" song and its poll leave the first screen while the greeting is on.
- **Assumption:** it stays until 1 January 2027, 00:00 (Medellín), because the message says "next year".

## Files to touch
- `public/hero/leykan-ep-visualizer.webp`, `data/greeting.ts`: create.
- `components/SongHero.tsx`: `greeting` heading, `GreetingHero`. `components/Hero.tsx`: dispatch.
- `lib/assistantContext.ts`: the poll line only when the song leads.
- `prompts/hero-design.md`, `docs/Features/Hero.md`, today's daily note.

## Copy (ES / EN)
| Piece | ES | EN |
| --- | --- | --- |
| Heading | Forest Media Récords les desea una feliz Navidad | Forest Media Récords wishes you a merry Christmas |
| Message | Gracias por todo lo que hemos logrado hasta aquí. El próximo año la vamos a romper. | Thank you for everything we've achieved so far. Next year, we're going to kill it. |
| Button (exists) | Escuchar en Spotify | Listen on Spotify |

## Design and motion
- Phones: the visualizer whole at the top, then heading, message and buttons. From 1024px: the visualizer tall at the right, the copy at the left.
- Same entrance and reduced-motion behaviour as the default hero. "Forma parte de Forest Media Récords" stays.

## Security, privacy and money
None. No new data, services or env vars.

## Acceptance criteria
- [ ] Fits the first screen at 360×640, 375×667, 390×844, 768×1024, 1024×768, 1280×720, 1440×900 and 1920×1080, in ES and EN, with nothing over the visualizer.
- [ ] After `until`, "Feliz Navidad" returns. The song hero and the event hero look the same as before.

## Checks
- [ ] `npx tsc --noEmit`, `npx eslint app components data lib`, `npm run build`, the vault check

## Manual test steps
1. `npm run dev`, open `http://localhost:3000` at phone and desktop width, in both languages.

## Change, 2026-12-24 (Daniel, after it was published)
Daniel lifted the hero rules for this occasion and asked for a new design with `/design-taste-frontend` and a Christmas hat above the heading. `components/ChristmasHero.tsx` replaces `GreetingHero`: the greeting as one block of type from edge to edge, a drawn Santa hat on its first letter, Leykan on the car cut from the visualizer with no frame, and the EP's five titles in their own lettering. The skill's design principles were used; its page kit, dealt palettes and finish gate were not, because they build whole new pages. Branch: `feat/christmas-type-hero`.
