# 017 · Simplify the home page

**Date:** 2026-12-19 · **Branch:** `feat/simplify-home` · **Status:** built, not merged

## Goal
Visitors see "send your music" and "book the studio" as soon as they arrive and at any point on the page. The home goes from 13 sections (about 27 phone screens) to 5, plus the agenda when an event is coming, with no permanent Kick content.

## Final page
1. Hero
2. Envía tu música (`#demos`)
3. Reserva el estudio (`#estudio`)
4. Agenda (`#agenda`), only with an upcoming event
5. La joya oculta (`#joya`)
6. Nuestros artistas (`#artistas`), with each artist's top 3 songs
7. Two folded rows: Nuestro equipo (`#equipo`) and Apoya a Forest (`#apoyar`)
8. Footer, with larger social links

Removed: Kick, Streamers, Trending. Merged: Top songs into Artists, Follow us into the footer.

## Docs to read first
- `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, and the Next.js docs in `node_modules/next/dist/docs/` for `Link` and the viewport export.
- MDN: `<details>` and `env(safe-area-inset-bottom)`.

## Code inspected
- `components/SiteNav.tsx`: "Estudio" shows only from 1440px; the header is already full at 1024px. Used on every page.
- `components/SongHero.tsx`: the live hero. Its last element, the song poll, sits 24px from the bottom of the screen.
- `components/chat/ChatLayout.tsx`, `components/CookieBanner.tsx`: both are fixed at the bottom, where the phone bar goes.
- `components/Agenda.tsx`: always adds the last 3 finished events. No event is upcoming today.
- `components/Roster.tsx`: the artist stage has a fixed height on desktop, so songs don't fit inside it.
- `data/topSongs.ts`: songs for Lentino, RS el Italiano and Leykan only; none has an audio preview.
- `data/events.ts` + `components/Hero.tsx`: a `main: true` event already takes over the hero and leaves when it ends.

## Decisions and assumptions
- **Decision:** both actions always visible: header buttons from 1024px, a bottom bar below that. **Rejected:** adding them inside the hero, which the team wants minimal.
- **Decision:** Team and Support are folded rows on the home, opened from a "Más" dropdown. **Rejected:** separate pages (Daniel's call). `/#equipo` and `/#apoyar` keep working, so no redirects are needed.
- **Decision:** no `/kick` page. The team may add one later.
- **Assumption:** LeoLugoLive and Trianiss stay in the team section, without their Kick links.

## Requirements
**Order**
1. `app/page.tsx` renders the sections in the order above.

**Quick actions** (new `components/QuickActions.tsx`, rendered by `SiteNav`)

2. From 1024px: two header buttons in the Kick button's place. Below 1024px: a slim fixed bar with both buttons, each at least 44px tall.
3. They link to `/#demos` and `/#estudio`, so they also work from the legal and 404 pages.
4. The bar hides while `#demos`, `#estudio` or the footer is on screen. One IntersectionObserver; missing elements are skipped.
5. The bar never covers content:
   - Add its height once to `.hero-gutter` in `app/globals.css`, below 1024px. This covers every hero mode.
   - Below 1024px, the chat button and the cookie notice sit above it. The chat button also hides while a form is on screen.
   - The bar is `z-40`, under the open menu and the chat.
   - Set `viewportFit: "cover"` in `app/layout.tsx` and add `env(safe-area-inset-bottom)` to the bar.

**Menu and footer**

6. Desktop links: Artistas, Agenda (only with an upcoming event), Joya oculta (only while live, as in the footer) and "Más". The phone menu lists the two actions first, then the same links, with Equipo and Apoyar shown directly.
7. "Más" is a button with `aria-expanded`. It opens on click, closes with Escape, an outside click or a choice, and works with the keyboard. Apoyar shows only when `hasSupport` is true.
8. The footer drops the removed links and the "Con el apoyo de Kick" line, and shows Instagram, YouTube and SoundCloud larger.
9. Remove dead links in `SiteFooter.tsx`, `NotFoundPage.tsx` and `Hero.tsx` (`#tendencia` twice, `#futuras-promesas` twice). Show `#agenda` links only with an upcoming event, through one shared helper.
10. The hero keeps "Forma parte de Forest Media Récords" in every mode.

**Folded rows** (new `components/MoreSections.tsx`)

11. Two `<details>` rows, closed by default. The row title is the `h2`; don't repeat the title inside.
12. A link to `#equipo` or `#apoyar` opens its row and scrolls to it: on page load, from the menu, and when the same link is clicked again after closing the row. Next's `Link` doesn't fire `hashchange`, so handle clicks too.
13. `Team` measures its tab rail when it mounts; measure again when the row opens. The Support video must not load while its row is closed.
14. No Support row when `hasSupport` is false.

**Artists and agenda**

15. The top 3 songs appear as a compact strip directly under the artist stage, inside the same tab panel: three columns on desktop, rows on phones. Reuse `Row` from `TopSongs.tsx`. Show nothing for artists without songs.
16. `Agenda` lists `upcoming(now)` only and renders nothing when it is empty.

**Kick**

17. Remove Kick from permanent text: `lib/dictionary.ts` (ES and EN), `app/layout.tsx` metadata, menu, footer, and the link in `data/team.ts`.
18. Keep `site.kick`, `hasKick`, the "Ver en Kick" event label and `data/streamers.ts`. Temporary streams and the team section use them.
19. `lib/assistantContext.ts`: remove the Kick, Tiraderas, Cantina and streamers blocks and the Kick channel in its replies. Keep the two streamers' bios in the team block. Update section names and positions.
20. Document in `data/events.ts` how to promote a stream: `main: true`, real `end`, `url`, poster, one main event at a time, and a redeploy after it ends. Without `end`, it leaves the hero 2 hours after it starts.

**Cleanup** (separate last commit)

21. Delete `KickSection`, `Streamers`, `Trending`, `FollowUs`, `FuturasPromesas`, `data/trending.ts`, `app/preview/lo-mas-escuchado`, and any styles, copy and media left unused. Search for other uses before deleting each one. Leave `Tiraderas.tsx`.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| `actions.music` | Envía tu música | Send your music |
| `actions.studio` | Reserva el estudio | Book the studio |
| `nav.more` | Más | More |
| `hero.lede` | Forest Media Récords es una compañía musical de Medellín dedicada a desarrollar artistas: producción, contenido y shows en vivo. | Forest Media Récords is a music company from Medellín devoted to developing artists: production, content and live shows. |
| `agenda.intro` | Conciertos, streams, showcases y lanzamientos. Entre más caliente, más cerca está. | Concerts, streams, showcases and releases. The hotter it glows, the closer it is. |
| `forge` audience step, tag | Streams · redes · comunidad | Streams · socials · community |
| `forge` audience step, body | Streams, videos y redes: construimos una comunidad que te siga de lanzamiento en lanzamiento. | Streams, videos and socials: we build a community that follows you from release to release. |
| Page description | Forest Media Récords es una compañía musical de Medellín dedicada a desarrollar artistas. Envía tu música, reserva el estudio y conoce a nuestros artistas. | (Spanish only) |
| Link preview | Forjamos artistas en Medellín. Envía tu música o reserva el estudio. | (Spanish only) |

## Design and motion
- Use the `impeccable` skill and the existing tokens and materials. Music is `btn-hot`, studio is `btn-steel`.
- The bar and dropdown are solid steel plates: no blur, no new colours.
- Rows open with a short `ease-hammer` transition, instant under reduced motion.
- Don't redesign the demo form or the studio; only move them.

## Security, privacy and money
- No new data, env vars or services. The forms keep their current validation.

## Cost impact
None.

## Confirm with Daniel before merging
- Does the Kick agreement require a visible credit? `PRODUCT.md` says Kick "should be visibly credited".
- Trianiss's bio says he streams mainly on Kick. Keep it until the team sends a new text; don't write one.
- The legal pages name Kick as an external site. Suggested wording: "plataformas de streaming".
- The team chose to keep "Síguenos" on 2026-12-06; it now lives in the footer.

## Vault updates
- New decision note for this order and the Kick rule, superseding the order in "Sections are compacted to what visitors act on".
- Update `docs/Home.md`, the affected feature notes, the roadmap, open questions and the daily log.
- Update `PRODUCT.md`, `CLAUDE.md` and `DESIGN.md`, so later work doesn't bring Kick back.

## Acceptance criteria
- [x] At 390, 768, 1024 and 1440px, both actions are visible on the first screen, including a first visit with the cookie notice open.
- [x] Nothing covers the song poll, the form fields or the submit buttons. No horizontal scroll.
- [x] No link in the header, footer, 404 page or any hero mode leads nowhere. Also test with `heroRelease` set to `""`.
- [x] The "Más" dropdown and both rows work with mouse, touch and keyboard, in ES and EN.
- [x] `/#equipo` and `/#apoyar` open their row when loaded directly. `/votar` still works.
- [x] With no event, there is no Agenda section or link. With a test event, both appear without past events.
- [x] A temporary `main: true` stream takes over the hero and leaves when it ends. Remove the test event.
- [x] "Kick" appears nowhere on the page outside an active event, except the two texts awaiting approval.

## Checks
- [x] `npx tsc --noEmit`, `npm run lint`, `npm run build`
- [x] `python3 .claude/skills/obsidian-gardener/scripts/check_vault.py docs`
- [x] Impeccable detector output reviewed
- [x] Click-through on `npm run build && npm start`: phone and desktop, ES and EN, reduced motion
- [x] Forms checked with their `sent` and `error` previews. Real submissions email the label.

## Manual test steps
1. Run `npm run build && npm start` and open `http://localhost:3000` at 390px wide.
2. Check both buttons at the bottom, tap each one, and confirm the bar hides on the form.
3. Open the menu, choose Equipo, then Apoyar. Each row opens and scrolls into view.
4. Choose each artist. Songs show for Lentino, RS el Italiano and Leykan only.
5. Repeat at 1024 and 1440px, using the "Más" dropdown, in English too.

## Limits
- Don't commit the unrelated changes already in the working tree (`skills-lock.json`, the untracked agent and skill folders, older daily notes).
- **Don't merge or push to `main` without Daniel's explicit yes.** A push publishes the site.
