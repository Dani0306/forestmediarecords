---
type: decision
status: accepted
date: 2026-12-04
tags:
  - decision
---

# Weekly previews are our own clips

## Context
[[Joya oculta]] lets visitors hear a piece of each week's song on the site. The options were our own short clips, Spotify's embed player, or Spotify's API previews.

## Decision
Our own ~30 s MP3 clips, cut by us from the audio the team sends, served from the site and played through one page-wide player (`lib/usePreviewPlayer.ts`), shared with [[Top songs]]. Rejected: the Spotify embed (it looks like Spotify, and as a third-party embed it would have to wait for cookie consent) and Spotify Web API previews (no longer served to new apps since late 2024).

## Consequences
Each week needs the audio and a start point from the team, and about 0.5 MB of clips per artist in `public/joya/`. No third party, no cookies, and the player matches the forge. Only one song plays on the page at a time.
