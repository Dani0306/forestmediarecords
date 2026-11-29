---
type: decision
status: accepted
date: 2026-11-29
tags:
  - decision
---

# Team members reference artists and streamers

## Context
The [[Team]] section lists every person at Forest Media Récords with their position and bio. Artists and streamers already have roles and bios in `data/artists.ts` and `data/streamers.ts`.

## Decision
`data/team.ts` lists artists and streamers by slug (`{ from: "artist", slug }`, `{ from: "streamer", slug }`) and a resolver reads their role and bio from those files. Only people who exist nowhere else (founders, staff) carry their own role and bio (`from: "own"`). The developer entry reads `site.credits`. Rejected: copying the bios into the team file, which would drift the next time a bio changes.

## Consequences
Editing an artist's bio updates the roster and the team at once. An artist marked `soon` or `sample` shows "Biografía muy pronto" on the team list instead of placeholder text. Full names shown under stage names (`fullName`) are typed in `data/team.ts` from each person's bio.
