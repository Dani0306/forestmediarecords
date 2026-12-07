---
type: decision
status: accepted
date: 2026-12-06
tags:
  - decision
---

# One vote per browser, checked on the server

## Context
The team wants a poll on the song of the week ([[Joya oculta]]) where each person votes once, for feedback. The site has no accounts.

## Decision
Scale: Buena · Regular · Mala (the team's choice over 1–5, 0–10 and like/dislike). One vote per browser, enforced on the server: the first vote sets an httpOnly `fmr_voter` cookie and records `joya:<week>:voter:<id>` with `SET NX` in Upstash Redis; a second vote from that browser is refused and shown the results. A backstop caps new votes at 30 per network per week (only a SHA-256 of the address plus the week is stored). Results are shown to voters after they vote. Rejected: blocking by IP alone (Colombian carriers put many phones behind one address), device fingerprinting (unreliable, needs consent), login (kills participation).

## Consequences
A different browser or a private window can vote again; that limit is stated in the code and here. Needs the Upstash store connected in Vercel; without it the poll is hidden. Privacy text lists the cookie, the hashed address and the vote. Cost: about 6 store commands per vote, inside the free tier (500K a month).

## Update 2026-12-07
The scale changed at the team's request from Buena · Regular · Mala to a score from 1 to 10 in three bands ("No me llega" 1–3, "Buena" 4–7, "Palo" 8–10). The one-vote rule is unchanged; scores are stored under new `joya:v2:` keys.
