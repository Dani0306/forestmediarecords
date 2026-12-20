---
type: feature
status: built
date: 2026-10-10
code: "components/Tiraderas.tsx"
tags:
  - feature
  - kick
related:
  - "[[Agenda]]"
  - "[[Streamers]]"
  - "[[Kick section]]"
  - "[[Tournament as its own section with a live bracket]]"
  - "[[Six players, best three to a battle royale]]"
  - "[[Eight-player bracket with a surprise entrant]]"
---

# Mundial de Tiraderas

**Code:** `components/Tiraderas.tsx`, `data/tiraderas.ts`, round dates in `data/events.ts`, bracket CSS in `app/globals.css`

## What it does
LeoLugoLive's tiradera (diss track) tournament with Forest Media Récords, from the team's announcement (2026-10-10). Section `#tiraderas`, right after the [[Agenda]]; nav link "Tiraderas" (desktop from 1440px, always in the mobile menu).
- Heading "Mundial de Tiraderas", caption "2026 · LeoLugoLive × Forest Media Récords", intro (says the draw was at 8:00 p. m. and the grand final is Thursday 10 Dec at 9:00 p. m., Colombia time), tagline "6 streamers · 3 jueces · un campeón". Six players since 2026-11-02 (Carlogato and Edisson left) → [[Six players, best three to a battle royale]]; it replaced [[Eight-player bracket with a surprise entrant]].
- Prize $500.000 COP (raised from $100.000 on 2026-10-14) in the glow readout, with its note (provided by the Forest Media Récords investment fund; the "surprise prizes" line was dropped 2026-10-16); hot "Ver en Kick" and steel "Agregar al calendario" for the next round.
- **Competidores** line-up (right under the judges' panel, before the calendar): one card per participant from `participants` in `data/tiraderas.ts` (photo in public/tiraderas/participants/ (removed), name, Kick channel). The whole card links to the channel; photos sit in a lighter forge grade (`.fighter`) and heat to true colour with an ember line on hover or focus. Readout "6 streamers". (With `surprise: true` an open place reads "7 + 1 sorpresa": the open place is a hatched card with an ember "?" and "Sorpresa · se revela pronto" (3:4 like the photo cards); without it, open places read "Por anunciar" and the readout "n / 6 anunciados".) 6 columns from 1280px, 3 from 640px, 2 on phones. The six: ElFerpo2, soyjosema, Emvy_29, Cuartiz, Cang5 (kick.com/cang5) and Pablomeji4 (kick.com/pablomeji4). Carlogato and Edisson left on 2026-11-02.
- **Calendar**: one row per round (Sorteo 16 Oct, Face off 23 Oct, Primera ronda 6 Nov, Battle royale 13 Nov, Gran final 21 Nov; the draw 20:00 and the rest 19:00 Colombia time, shown as "19:00 hora Colombia", Kick, all channels). Each row is heated by how close it is; the next one shows "Siguiente" with a countdown and a heat bar; finished rounds dim to "Finalizado". Each upcoming row has an `.ics` button.
- **The draw video**: `watchUrl` on the Sorteo round (https://youtu.be/bVALI_U5n5g) shows a steel "Ver el sorteo" button on that calendar row and a small ember link in the bracket's header.
- **Bracket** (full width, right after the line-up and above the calendar; swipeable on phones): Ronda 1 (the six, listed without pairs; the best three go through) → Battle royale (three slots; the best two go through) → Final (two) → Campeón, joined by anvil hairlines (`.bracket-out`, `.bracket-in-line`); the line into the champion carries the final's heat. Data: `bracket.round1`, `advance1`, `advance2`, `champion` in `data/tiraderas.ts`. Later slots read "Por definir" until the results are known. A bracket name that matches a participant's `name` (case-insensitive) shows their photo next to it.
- **Judges' panel** (right after the header, before the competitors, because the judges score every tiradera): a heated plate (heat line on top) with "Jueces" in large stencil, "3 / 3 confirmados", and big square photo cards linking to each Kick channel: Jaycol (public/tiraderas/juries/jaycol.jpg (removed), kick.com/jaycol), Trianiss (`triana1.avif`, chosen over his lead photo because it has no sponsor backdrop; kick.com/trianiss) and LeoLugoLive (his portrait). An unfilled seat (`judgeSeats: 3`) would show "Por confirmar". The scoring criteria (letra, ritmo, creatividad, each with a heat rod; the "1–3 points" labels were dropped 2026-10-16) sit in the same panel. On desktop the title and scoring are on the left and the judges on the right; on phones the judges are 2 across, an odd last judge spans the row as a wide card (`.judges` in `app/globals.css`), and an open seat is a slim bar.
- **Cómo se hacen** (right of the calendar, below the bracket): each competitor makes their tiradera however they like (no BandLab rule, and no "must be made live on stream" rule; both dropped), YouTube or own beat, 3–8 min, optional video. The "3:00 winner's moment" block was removed on 2026-10-16.
- The five rounds are regular `stream` events (`main: false`), so they also appear in the [[Agenda]], the [[Kick section]] list and LeoLugoLive's next stream in [[Streamers]]. Event cards use LeoLugoLive and Trianiss photos until the poster exists, except Round 1 (6 Nov), which show Jaycol (public/tiraderas/juries/jaycol.jpg (removed); the earlier `jaycol-tall.avif` mirror crop was trashed on 2026-10-24 as unused) and whose "Ver en Kick" goes to kick.com/jaycol (event `url`), as the team asked. `lib/eventPhoto.ts` gives judge and competitor photos their own alt text ("Jaycol, juez del Mundial de Tiraderas").
- The [[Chat assistant]] knows the tournament (`tiraderasInfo()` in `lib/assistantContext.ts`).

## Round restructure (2026-11-08)
Format moved from six players with a battle royale to **eight players, four duels, two per round**: Round 1 (6 Nov, done: Soyjosema and Cuartiz moved on, Emvy_29 eliminated), Round 2 (13 Nov: Cang5 vs Pablomeji4 and Coptero vs Carlogato, ending with a draw for the semifinal pairings), Semifinals (drawn, date not set), Final (21 Nov). Event `tiraderas-battle-royale` became `tiraderas-ronda-2`; the bracket has five columns (Round 1, Round 2, Semifinals, Final, Champion). Admin picks: `r2:<name>` per Round 2 duel, `sf:<name>` for finalists, `final`. Round 1's result lives in `bracket.round1` in `data/tiraderas.ts`. Coptero joined the line-up on 2026-11-10 and Carlogato's card was removed. Supersedes the battle-royale parts above and [[Six players, best three to a battle royale]].
- [x] Coptero added to the line-up (2026-11-10, kick.com/coptero, photo `coptero.webp` 350×350); Carlogato removed from the line-up (he is still named in Round 2's bracket duel; confirm)
- [ ] Semifinals date (no event yet, the column reads "Cruces por sorteo"); confirm the final is still 21 Nov
- [ ] ElFerpo2's Round 1 result isn't in the bracket (not stated)

## Line-up change (2026-11-12)
ElFerpo2 left the line-up and Carlogato returned; seven competitors (`players: 7`), no open slot. Round 1's recording is `watchUrl` on its round (button "Ver la primera ronda") and `replay` on its event. Copy and the chat assistant say seven.

## Open issues
- [ ] Official poster: swap `image` on the five events in `data/events.ts`
- [ ] Fill the bracket after the draw (16 Oct) and after each round
- [x] Participants' photos and Kick channels (6 of 8, 2026-10-12)
- [x] ~~The two remaining participants~~: never confirmed; the format moved to six players (2026-10-13)
- [ ] Cuartiz's photo shows a toy rifle and a pistol held to his head: confirm the team is fine with it on the label's site
- [x] Jaycol's channel link and photo (2026-10-13)
- [x] Seventh participant: Cang5 (2026-10-14)
- [x] The eighth participant: Pablomeji4 (2026-10-16); `surprise` set to false
- [x] valedanyy07 left the line-up; Carlogato took the place (2026-10-16)
- [x] Carlogato and Edisson left; format became six players (2026-11-02)
- [ ] Date and video of the new draw (the Sorteo row and "Ver el sorteo" still point to the 16 Oct draw, which included the two who left)
- [ ] Confirm the round dates (6, 13 and 21 Nov) still hold
- [x] The third judge: Trianiss (2026-10-13)
- [ ] Hero: the secondary "Próximo en agenda" strip is commented out in `components/Hero.tsx`, so the first screen doesn't show the next round

## Decisions
[[Tournament as its own section with a live bracket]] · [[Eight-player bracket with a surprise entrant]]

- 2026-10-21: the header buttons now read "Ver en Kick" (hot) and "Ver en YouTube" (steel, links to the label's YouTube channel from `site.socials`), then "Añadir al calendario". Copy key `tiraderas.watchYoutube`.

## Picking winners (2026-10-23)

Open the site with `/?admin` (that browser stays in admin mode; `?admin=off` leaves it). In the bracket, tap the competitors who go through each round (three from Round 1, two from the battle royale, then the champion); tap again to clear. They advance by themselves (Round 1 → battle royale → final → champion), logic in `lib/winners.ts`. Picks are saved in that browser's localStorage. If the shared store is configured (`KV_REST_API_URL`, `KV_REST_API_TOKEN`, `WINNERS_PASSWORD` in Vercel, an Upstash Redis from the Marketplace), `app/api/winners/route.ts` also saves them there and every visitor sees them; without it only the admin's browser shows them.

- 2026-10-24: the face off round carries the YouTube replay (`https://youtu.be/HAtpw_8Kbb8`) as a "Ver el face off" button; Trending card `face-off-mundial-tiraderas` sits third.

- 2026-11-22: rebuilt around the **grand final** (soyjosema vs Coptero, Sat 28 Nov, 7:30 PM): face-off, countdown, judges, prize, road to the final; placed right after "Lo nuevo". See [[2026-11-22]].
- 2026-11-26: the team moved the grand final from Sat 28 Nov, 7:30 PM to **Sun 29 Nov, 7:00 PM** (Colombia time): `tiraderas-final` in `data/events.ts`, the intro in `data/tiraderas.ts` and the chat assistant. See [[2026-11-26]].
- 2026-11-29: the grand final is the main event: it takes over the [[Hero]] (countdown) on the day, with a VS print of both finalists (`final-vs.webp`, removed 2026-12-08).
- 2026-11-29 (later): the takeover's picture is now the official story v2 (replaced twice since: v3 on 2026-11-29, v4 on 2026-12-05) (replaces `final-vs.webp`), shown large with `posterLead`. See [[2026-11-29]].
- 2026-11-29 (evening): the team moved the grand final again, from Sun 29 Nov to **Sat 5 Dec, 7:00 PM** (Colombia time): `tiraderas-final` in `data/events.ts`, the intro in `data/tiraderas.ts`, the chat assistant, and the story v3 ("Sábado 5 dic · 7:00 PM"). It stays the main event, so the hero counts down to it until then. See [[2026-11-29]].
- 2026-11-29 (evening): the grand final is off the hero for now (`main: false`, team): the F.M.R release takeover is back. The Tiraderas section and the agenda card stay, with the story picture. Set `main: true` again as Sat 5 Dec gets close. See [[2026-11-29]].
- 2026-12-05: the team moved the grand final again, from Sat 5 Dec, 7:00 PM to **Thursday 10 Dec, 9:00 PM** (Colombia time, "next Thursday"): `tiraderas-final` in `data/events.ts`, the intro in `data/tiraderas.ts`, the chat assistant, and the story, now public/tiraderas/final-story-v4.webp (removed) ("Jueves 10 dic · 9:00 PM", rendered from the git-ignored `marketing/tiraderas-gran-final/` source; v3 deleted). Still `main: false`: the hero keeps the F.M.R release for now, and the final is the "Próximo en agenda" strip. Set `main: true` when the team wants the hero countdown back. See [[2026-12-05]].
- 2026-12-10: the grand final (tonight, 9 PM) is `main: true` again: it takes over the [[Hero]] with the flyer led large and the live countdown until the event ends (start + 2 h). Afterwards set `main: false` and the F.M.R release takeover returns.
- 2026-12-10: **prediction poll** "¿Quién gana la gran final?" (`prompts/012-final-poll.md`): two options (the finalists), one vote per browser (the same `fmr_voter` cookie), open until the final starts, then the results open to everyone. `app/api/final-vote/route.ts`, `lib/finalVote.ts`, `components/tiraderas/FinalPoll.tsx`; keys `final:tiraderas-final:…` in the same Upstash store. Cap 60 new votes per address. Preview `/preview/final-poll`.
- 2026-12-10 (night): **soyjosema is the champion** (team). `bracket.champion` set; the hero crowns him ("¡Soyjosema es el campeón!", crown stamp, the poll's prediction share) and stays on the first screen until `grandFinal.championHeroUntil` (Sunday 13 Dec, 23:59, Claude's pick). The section shows "La final terminó · Campeón: soyjosema".
- 2026-12-10 (night, team): the tournament is over. **Section off the page** (`app/page.tsx`), its nav link and the video hero's shortcut removed; code kept. The hero is now the champion's own (`ChampionTakeover` in `components/Hero.tsx`): soyjosema's photo in full colour edged in heat with a crown stamp, his name huge, "Campeón del Mundial de Tiraderas 2026", his road (semifinal over Pablomeji4, final over Coptero), the prize ($500.000 COP), the poll's prediction share, his Kick channel and the join button. It replaces the final's face-off hero once a champion is set and stays until `grandFinal.championHeroUntil`. Plan: in a couple of days the F.M.R video returns to the hero and the champion comes back as a section.
- 2026-12-10 (later, team): the champion hero became photo-led: his picture fills the hero (full screen on phones, the right side on desktop) with "Ganó el Mundial de Tiraderas 2026" and his name over it; the poll line, road table and prize row were removed.
- 2026-12-11 (team): the champion hero ended and the tournament moved into the [[Kick section]] as the latest Kick event: "Mundial de Tiraderas 2026" with a short summary (host, judges, criteria, the road through the semifinals, soyjosema over Coptero in the final), soyjosema as winner (linked to his Kick channel), the six names, and his photo plus the final's flyer as the prints (`data/kick.ts`). The old section (`components/Tiraderas.tsx`) stays off the page; code kept.
