# 012 · Poll: who wins the Tiraderas grand final?

**Date:** 2026-12-10 · **Branch:** `feat/final-poll` · **Status:** built

## Goal
Visitors vote once for who they think wins tonight's grand final (Thursday 10 Dec, 9 PM): **soyjosema** or **Coptero**, two options only. After voting they see how everyone voted.

## Docs read
- Upstash REST API (as in `prompts/011-joya-poll.md`): a JSON array POSTed with a Bearer token, `/pipeline` is not atomic, free tier 500K commands a month.
- Next 16 route handlers and async `cookies()` (`node_modules/next/dist/docs/`), already used by `app/api/joya-vote/route.ts`.

## Code inspected
- `app/api/joya-vote/route.ts`: the one-vote-per-browser pattern to follow (`fmr_voter` cookie, `SET NX`, tally hash, per-network cap, honeypot, 512-byte limit, honest status codes).
- `components/joya/Poll.tsx`, `lib/joyaVote.ts`: how the first poll loads, votes and shows results (never throws, hidden without the store).
- `components/Tiraderas.tsx`: the final's section; the two corners, the VS, the countdown plate. `data/tiraderas.ts`: `grandFinal.players` (the two finalists), `participantByName`.
- `data/legal.ts`: the `fmr_voter` cookie is described only for the song poll.

## Decisions and assumptions
- **Decision:** a new route `app/api/final-vote/route.ts`, same rules as the song poll, keys `final:<eventId>:voter:<id>` (SET NX, 60 days) and `final:<eventId>:tally` (HINCRBY on the player's slug). **Rejected:** generalising `joya-vote` into one shared route tonight: it works in production and the final starts in hours, so a copy is safer than touching it.
- **Decision:** the **same `fmr_voter` cookie** (one random id per browser). No new cookie; the privacy text just says "encuestas" instead of "la encuesta de la canción".
- **Decision:** voting is **open until the final starts** (21:00); the server refuses votes after that (409-style "closed"). It's a prediction, so a vote after the fight begins means nothing. After it starts, the results show to everyone, with no vote needed. **Rejected:** keeping it open all night (the live fight would sway it).
- **Decision:** results stay hidden before voting (no swaying), like the song poll.
- **Decision:** the network cap is **60** new votes per address per event (a fight night is busier than a song week, and carriers share addresses).
- **Assumption:** the poll sits in the Tiraderas section, between the face-off and the countdown plate. Moving it into the hero is a follow-up if wanted.
- **Assumption:** the option labels are the finalists' names exactly as the section prints them ("soyjosema", "Coptero", as in `data/tiraderas.ts`).

## Files to touch
- `app/api/final-vote/route.ts`: create. `GET ?event=tiraderas-final` returns `{ configured, open, voted?, tally?, total? }`; `POST { event, choice, website }`.
- `lib/finalVote.ts`: create. Client helper (`loadFinalPoll`, `sendFinalVote`), never throws.
- `components/tiraderas/FinalPoll.tsx`: create. The two options and the results.
- `components/Tiraderas.tsx`: edit, mount the poll under the face-off.
- `lib/dictionary.ts`: `tiraderas.poll.*` (ES/EN). `data/legal.ts`: cookie text (ES/EN). `lib/assistantContext.ts`: one line.
- `app/preview/final-poll/page.tsx`: create, dev-only preview of every state.
- `DESIGN.md`, the vault (feature note, daily).

## Requirements
1. With the store configured and the final not yet started, the section shows "¿Quién gana la gran final?" with two options, one per finalist.
2. One tap votes (the options lock while it sends). Then: each finalist's share as a split bar and percentage, the total, and "Tu voto: <name>".
3. Same browser, later: results straight away; a second vote attempt answers "ya votaste" with the results.
4. From the final's start: no voting; the results show to everyone with "Votación cerrada".
5. Errors and the network cap show a steel line. Without the store the poll isn't rendered.
6. Keyboard: both options are buttons (Enter/Space); results are announced (`role="status"`); 44px targets; visible focus.
7. Reduced motion: the bars show at their size without growing.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| `tiraderas.poll.question` | ¿Quién gana la gran final? | Who wins the grand final? |
| `tiraderas.poll.vote` | Voto por {name} | I pick {name} |
| `tiraderas.poll.votes` | {n} votos | {n} votes |
| `tiraderas.poll.yours` | Tu voto | Your pick |
| `tiraderas.poll.closed` | Votación cerrada | Voting closed |
| `tiraderas.poll.thanks` | Gracias por votar. | Thanks for voting. |
| `tiraderas.poll.already` | Ya votaste. | You already voted. |
| `tiraderas.poll.error` | No se pudo guardar tu voto. Inténtalo de nuevo. | Your vote didn't save. Try again. |
| `tiraderas.poll.limit` | Demasiados votos desde esta red. Inténtalo más tarde. | Too many votes from this network. Try again later. |
| `tiraderas.poll.sending` | Enviando tu voto… | Sending your vote… |

## Design and motion
- In the forge world: a steel `.plate` under the face-off, an anvil edge, the question in title stencil, two equal option plates (the finalist's small print thumbnail, their name in stencil, the Kick-style channel line). Heat is state: the section's heat colour lights the chosen option; the other stays cold steel. One hot button rule: the options aren't hot buttons; the page's hot action stays "Ver en Kick".
- Results: one split bar (each side's share, the heat colour for the leader), the percentages in mono, the total and the visitor's pick in a mono line.
- Phone: the two options sit side by side (each over 150px wide at 390px). Desktop: centred, max ~44rem.
- States and previews (`/preview/final-poll?state=open|sending|voted|already|closed|error|limit`).
- Motion: the bar grows once on the hammer ease; a tap presses in to 0.96 (the song poll's `.poll-key` pattern). Reduced motion: no growth.

## Security, privacy and money
- No new env vars (same `KV_REST_API_*`). Everything validated server-side: body ≤ 512 bytes, `event` must be the final's id, `choice` one of the two slugs, honeypot `website`, per-network cap hashed with SHA-256 (the address is never stored), voting refused after the start time (server clock).
- Personal data: the same `fmr_voter` cookie, created only when voting. `data/legal.ts` is updated to say it covers the site's polls.

## Cost impact
- About 6 store commands per new vote, 2 per returning voter's visit; after the start, 1 per visit to read the results. Even 20,000 visits tonight is well under 10% of the free 500K a month. $0.

## Vault updates
- `docs/Features/Mundial de Tiraderas.md`, `docs/Decisions/` note only if the closing rule changes, today's daily note, `DESIGN.md`.

## Acceptance criteria
- [ ] Vote once: results appear; reload: results, no buttons; a second POST returns 409.
- [ ] A different browser can vote; the 61st vote from one address returns 429.
- [ ] A vote after the start time is refused; results are visible to a visitor who never voted.
- [ ] Without KV env vars: no poll, and the page works.
- [ ] Preview states at 390 and 1440 px, ES/EN, reduced motion.

## Checks
- [ ] `npx tsc --noEmit`, lint on changed files, `npm run build`
- [ ] Route tested locally against a mocked store (no production writes)
- [ ] Vault check

## Manual test steps (after deploy)
1. Open forestmediarecords.com before 9 PM, go to the Tiraderas section: pick a finalist; the split bar appears.
2. Reload: results, no buttons. Open a private window: vote once more there.
3. After 9 PM the buttons are gone and the results show.
