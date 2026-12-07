# 011 · A poll on the song of the week: Buena / Regular / Mala

**Date:** 2026-12-06 · **Branch:** `feat/joya-poll` · **Status:** built

## Goal
Under "La joya oculta de esta semana", visitors rate the week's song with one tap (Buena, Regular or Mala) so the team gets feedback. Each visitor votes once per song. After voting they see how everyone voted; before voting the results stay hidden so they don't sway the vote.

## Choices made by the user (2026-12-06)
- Scale: **Good / Fine / Bad** (ES "Buena · Regular · Mala"), picked over 1–5, 0–10 and like/dislike.
- Results: **shown to voters after they vote**.
- Store: the user will connect **Upstash Redis** in Vercel. Until then the poll stays hidden.

## Docs read
- Upstash REST API (upstash.com/docs/redis/features/restapi):
  - commands go as a JSON array POSTed to the REST URL, with `Authorization: Bearer <token>`;
  - `/pipeline` is not atomic; `/multi-exec` runs a batch atomically;
  - responses are `{ result }` or `{ error }`.
- Upstash pricing (upstash.com/pricing/redis): free tier is 500K commands a month, 250 MB of data, 10 GB of bandwidth, one database.
- Upstash ↔ Vercel integration: its env var names aren't listed. The route accepts both `KV_REST_API_URL`/`_TOKEN` and `UPSTASH_REDIS_REST_URL`/`_TOKEN`, as `app/api/winners/route.ts` already does.
- Next 16 route handlers and `cookies()` in `node_modules/next/dist/docs/` (checked again before coding).

## Code inspected
- `app/api/winners/route.ts`: the existing Upstash pattern (env names, `{ configured: false }` without a store, `no-store` headers).
- `components/JoyaOculta.tsx`: the details column (title, story, rail, action row). The poll goes under the action row. `data/joyaOculta.ts`: `joyaLive()` and `from`, which identifies the week.
- `data/legal.ts`: the privacy text (cookies and personal data) needs the vote cookie and the hashed address.

## Decisions and assumptions
- **One vote per browser, enforced on the server.**
  - On the first vote the server sets `fmr_voter`, a random ID in an httpOnly, Secure, SameSite=Lax cookie that lasts a year.
  - It records `joya:<week>:voter:<id>` with `SET … NX`. A second vote from the same browser is refused (409) and gets the results instead. Clearing the page or reloading doesn't help.
  - **Rejected:**
    - blocking by internet address alone: Colombian mobile carriers put many phones behind one address, so it would block real people;
    - device fingerprinting: unreliable, and it needs cookie consent;
    - login: kills participation.
  - **Limit, stated plainly:** someone using several browsers or private windows can vote more than once. No website can stop that without accounts.
- **A per-network backstop:** at most 30 new votes per network address per week, stored as a SHA-256 hash of the address plus the week (never the raw IP), expiring after 8 days. It stops scripts while leaving room for shared carrier addresses. The form's honeypot field stays.
- **Counting a vote:** `SET NX` has to succeed before the counter moves, and a transaction can't branch on a result, so the two run in sequence: `SET NX`, then, only if it returned OK, `HINCRBY joya:<week>:tally <choice> 1`. A crash between the two loses one count at worst. **Rejected:** a Lua `EVAL` script, which is atomic but harder to read and maintain at this volume.
- **Cheap for visitors who haven't voted:** `GET /api/joya-vote` without the voter cookie touches no Redis at all; it just says whether the store is configured. So the free tier's 500K commands go almost entirely on actual votes: about 6 per vote, 2 per returning voter's visit. (A `localStorage` flag was planned and dropped: the cookie already tells the server.)
- **The cookie needs no consent banner:** it's set only when the visitor votes, for the feature they're using (strictly necessary). `data/legal.ts` says so, and says that the address is kept only as a weekly hash.
- **Labels:** ES "Buena · Regular · Mala", EN "Good · Fine · Bad", ordered best to worst. Heat as state: Buena in white-hot glow, Regular warm, Mala cold steel.
- **Assumption:** the question reads "¿Qué te pareció «Messi»?" / "What did you think of “Messi”?", with the line "Tu voto nos ayuda a elegir y mejorar." / "Your vote helps us pick and improve."

## Files to touch
- `app/api/joya-vote/route.ts`: create. `GET` returns `{ configured, voted, tally?, total? }` and `POST` takes `{ week, choice, website }` (validated: `week` must be the live week's `from`, `choice` one of `good|fine|bad`). Both send `no-store` headers, answer `{ ok }` with honest status codes (400, 409, 429, 503), and log with a `[joya-vote]` prefix.
- `lib/joyaVote.ts`: create. A client helper (`loadPoll`, `sendVote`) that never throws and returns `{ ok, … }`.
- `components/joya/Poll.tsx`: create. The poll block, its states and the results.
- `components/JoyaOculta.tsx`: edit. Add `<Poll />` under the action row. `app/preview/joya-oculta/page.tsx`: `?poll=open|sending|voted|already|error`.
- `lib/dictionary.ts`: `joya.poll.*` (ES/EN). `data/legal.ts`: cookie, hashed address, vote, plus the policy date. `.env.example`: a note that the same KV vars power the poll. `lib/assistantContext.ts`: one line (you can rate the song in its section).
- `DESIGN.md`, the vault (feature note, decision note, daily, roadmap).

## Requirements
1. With the store configured and the song live, the poll shows "¿Qué te pareció «<title>»?" with three buttons.
2. One tap votes. The buttons lock while it sends, then the results appear:
   - three rows: label, a heat bar sized to its share, the percentage;
   - the total ("128 votos");
   - the visitor's choice marked "Tu voto".
3. On a later visit (same browser) the visitor sees the results straight away. A second vote attempt shows "Ya votaste" and the results.
4. Errors leave the buttons usable with a steel line, "No se pudo guardar tu voto. Inténtalo de nuevo." Too many votes from one network shows "Demasiados votos desde esta red. Inténtalo más tarde."
5. Without the store (`configured: false`) the poll isn't rendered.
6. Keyboard: the three choices are a radio group; Enter or Space votes. Results are announced (`role="status"`). Targets are 44px and focus is visible.
7. Reduced motion: the bars appear at their size without growing.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| `joya.poll.question` | ¿Qué te pareció «{title}»? | What did you think of “{title}”? |
| `joya.poll.why` | Tu voto nos ayuda a elegir y mejorar. | Your vote helps us pick and improve. |
| `joya.poll.good` / `fine` / `bad` | Buena / Regular / Mala | Good / Fine / Bad |
| `joya.poll.votes` | {n} votos | {n} votes |
| `joya.poll.yours` | Tu voto | Your vote |
| `joya.poll.thanks` | Gracias por votar. | Thanks for voting. |
| `joya.poll.already` | Ya votaste por esta canción. | You already voted for this song. |
| `joya.poll.error` | No se pudo guardar tu voto. Inténtalo de nuevo. | Your vote didn't save. Try again. |
| `joya.poll.limit` | Demasiados votos desde esta red. Inténtalo más tarde. | Too many votes from this network. Try again later. |

## Design and motion
- Under the action row, on an iron hairline:
  - the question in title stencil (1.5rem) and the why-line in Archivo;
  - three equal tiles, each a stencil label over a short heat bar in its colour, with an anvil edge that turns ember on hover or focus;
  - the chosen tile fills with its heat at 12%.
- Results replace the tiles. They're hairline rows (label, a 3px heat bar that grows from 0 to its share on the hammer ease, the percentage in mono), "Tu voto" in glow on the visitor's row, and the total in mono.
- Phone: the tiles stay three across (each over 100px wide at 390px).
- No new colours, fonts or materials.

## Changes while building
- No `localStorage` flag (see above). About 6 store commands per new vote (check, network count, `SET NX`, count, tally), not 4.
- Tested against an in-memory stand-in for Upstash's `/pipeline`:
  - first vote 200 with the cookie set; a repeat 409 with the results; GET with the cookie returns the results;
  - a new browser votes;
  - bad week or choice 400, a huge body 413, the honeypot 200 without counting;
  - the network cap's first 429 at the 31st vote, while another network still votes.

## Changes after release (2026-12-07, team)
- Scale: a score from **1 to 10** in three bands: "No me llega" 1–3 (cold), "Buena" 4–7 (warm), "Palo" 8–10 (white hot). EN: "Not feeling it", "Good", "Banger". It replaces Buena · Regular · Mala, which the team found too harsh.
- Results: the average out of 10 plus the split by band, with "Tu voto: N".
- Keys moved to `joya:v2:<week>:…`, so the earlier test votes are ignored.
- Setup note: the Vercel connection must have an **empty custom prefix**, or the variables get names the site doesn't read.

## Redesign (2026-12-07, "Marcador")
- The team found the poll too busy, with badly balanced type. Three directions were built on a dev-only page and compared at desktop and phone: A "Medidor" (a ten-cell ruler that turns into a histogram), B "Sello" (big keys and the winning band stamped huge) and C "Marcador" (band plates). **The team picked C.**
- Removed: the "Tu voto nos ayuda a elegir y mejorar" line, the per-band result rows with ranges and bars, the separate thanks line. The verdict got shorter ("El 63% dice que es PALO", "63% say it's a BANGER").
- Voting: the numbers live inside three band plates. Results: the average as a stamped numeral, the verdict and one count line beside it, and the same plates holding each band's share, the leading one lit.
- No change to the route, the store or the rules.

## Security, privacy and money
- Secrets stay on the server: the KV URL and token are already in `.env.example`, and nothing new goes in `NEXT_PUBLIC_`.
- The route validates and caps everything: body size, `week` equal to the live week, `choice` in the allowed set, honeypot.
- The IP is never stored raw, only `sha256(ip + week)`. No vote is linked to a person. Votes are kept for 60 days (the voter keys expire), and the tallies stay for the team's record.
- Rate limit per network per week, plus the server-side one-vote rule.
- `data/legal.ts`: add the `fmr_voter` cookie (purpose, a year), the hashed address (anti-abuse, 8 days) and the vote itself.

## Cost impact
- Upstash free tier (500K commands a month): about 4 commands per vote and 1–2 per returning voter. Even 10,000 votes a month uses well under 10% of it. $0. If the free tier is ever exceeded, the poll shows its error state; nothing else on the site depends on it.

## Vault updates
- `docs/Features/Joya oculta.md` (poll), `docs/Decisions/One vote per browser, checked on the server.md`, daily note, roadmap; `.env.example` comment.

## Acceptance criteria
- [ ] Vote once: the results appear. Reload: the results show and the buttons don't. A second POST from the same browser returns 409.
- [ ] A new browser can vote. The 31st vote from one network in a week returns 429.
- [ ] Without KV env vars: no poll, and the page works.
- [ ] Preview states, 390px and 1440px, ES/EN, reduced motion.

## Checks
- [ ] `npx tsc --noEmit`, `npm run lint` (changed files), `npm run build`
- [ ] Route tested locally against a mocked store (no production writes)
- [ ] Vault check

## Manual test steps (after you connect Upstash)
1. Vercel → your project → Storage → Create Database → Upstash for Redis (free) → connect it to the project (Production and Preview). Check that the env vars appear (`KV_REST_API_URL`/`TOKEN` or `UPSTASH_REDIS_REST_URL`/`TOKEN`), then redeploy.
2. Open the site, vote: the results show. Reload: the results still show.
3. Open a private window: you can vote once there too (that's the stated limit).
