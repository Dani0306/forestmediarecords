---
type: decision
status: accepted
date: 2026-12-06
tags:
  - decision
---

# Stories are shared as an image, the visitor adds the link

## Context
The team wants visitors to share the song of the week ([[Joya oculta]]) to their Instagram stories, with a link to the song on Spotify.

## Decision
The site makes a 1080×1920 story image at build time (`next/og`, `/joya/story/es|en`) and hands it to the phone's share menu with the Web Share API (`navigator.share({ files })`), in a second tap so it has its own user activation. The first tap copies the Spotify link, and the panel tells the visitor to paste it with Instagram's link sticker. Rejected: Meta's "Sharing to Stories" (Android/iOS apps only, needs a Facebook App ID, and has no link field per its docs, read 2026-12-06); drawing the image in the browser (font timing, and Safari loses the tap during the work); rendering it with Playwright each week (a manual step and a new dependency).

## Consequences
No third party, App ID or tracking. The link always needs the visitor's paste. Desktop and in-app browsers get a fallback (press-and-hold image, download, copy link). The weekly processing also writes `assets/story/cover.jpg` and `cover.json` (Satori can't read WebP, and a fixed path keeps the build from tracing the whole project). Needs a real-phone test each time the flow changes.

## Update 2026-12-06
At the team's request the link step was removed: no copy, no link-sticker advice. The flow is now one tap (the image is loaded while the button is on screen, so `navigator.share()` runs straight from the tap). A more direct route into Stories (Instagram opening with the image placed) exists only for native apps with a Facebook App ID, through the iOS pasteboard or an Android intent, which a website can't use; it has no link option either.
