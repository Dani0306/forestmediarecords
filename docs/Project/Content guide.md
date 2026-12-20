---
type: reference
status: active
date: 2026-10-05
tags:
  - project
  - content
---

# Content guide

How to replace placeholders with real content. No component changes needed.

## Events (`data/events.ts`)
```ts
{
  id: "lentino-live",            // unique, kebab-case
  type: "concert",               // concert | stream | showcase | release
  title: { es: "…", en: "…" },
  artists: ["lentino"],          // artist slugs
  start: "2026-10-24T21:00:00-05:00",
  end: "2026-10-25T00:00:00-05:00", // optional, default start + 2h
  place: { es: "…", en: "…" },
  url: "https://…",              // optional: tickets / Kick / release
  main: true,                    // required: true → takes over the hero's first screen
  image: "/artists/lentino/lentino-1.avif", // optional, else lead artist photo
  poster: { width: 1254, height: 1254 }, // optional: image is a poster (its pixel size); the hero shows it whole, in colour, in its own shape
  sample: true,                  // REMOVE for real events
}
```
Finished events move to "Mostrar finalizados" automatically.

## Artists (`data/artists.ts`)
- `name`, `photos[]` (first = lead; paths like `/artists/lentino/lentino-1.avif` or `/RS/RS1.avif`, case-sensitive; `lift` brightens dark stage shots, about 1.1 to 2.1), `kickUrl`, `links[]`, `listen` (`spotify`, `youtube` URLs for the Escuchar button; empty shows "Muy pronto").
- `profile`: `role`, `genres`, `city`, `since`, `bio` (paragraphs ES/EN; the first is the intro). Remove `sample: true` once real.

## Promote a stream on the first screen (`data/events.ts`)
The site has no permanent Kick content ([[Home led by two actions, no permanent Kick content]]). Add the stream as an event with `type: "stream"`, `main: true`, its real `start` **and `end`**, its `url` and its poster. It takes over the hero, shows in the agenda and leaves when it ends. One main event at a time, and redeploy after it ends. The full steps are at the top of the file.

## Streamers (`data/streamers.ts`)
Only the team section uses these now. One entry per streamer: `name` (full name, shown in the details), `handle` (Kick nickname, the big name), `url` (Kick channel), `photo` (in a folder per streamer, e.g. `public/streamers/trianiss/`; `focus` sets the crop; `sample: true` only for stand-ins), optional `highlight` (a poster and link for something on their channel), and `profile` (`role`, `content[]`, `schedule`, optional `origin` / `base`, `bio` as paragraphs: the first shows, the rest open with "Leer biografía completa"). The next stream comes from `data/events.ts`: an upcoming `stream` whose `url` is the channel. See [[Streamers]].

## Studio (`data/studio.ts`)
`services[]`: `name`, `body`, `price` (COP, a number), `unit` (`piece` per song, `session`, `block` per 4 hours), optional `includes`, `main: true`, `blocks` (lets the form pick 4-hour blocks). `slots` are the bookable time slots (samples until the real hours exist; `slotsSample` shows the tag). See [[Studio]].

## Legal (`data/legal.ts`)
`legalMeta` (updated date, `draft`, company name, NIT, address, email) and the `privacy` / `terms` documents in ES and EN as titled sections. Fill the [brackets] and set `draft: false` after legal review. See [[Legal pages]].

## Site (`data/site.ts`)
- `contactEmail`: empty keeps the demo form closed.
- `kick.url` / `kick.handle`: used only by stream events.
- `socials[]`: shown in the footer.

## Copy (`lib/dictionary.ts`)
Edit ES and EN together. Keys are grouped by section (`nav`, `hero`, `agenda`, `actions`, `roster`, `forge`, `studio`, `demo`, `cookies`, `legal`, `footer`).

## Media (`public/`)
Photos as AVIF (small, about 20 KB), grouped by folder (`public/artists/lentino/`, `public/artists/rs-el-italiano/`, `public/streamers/leolugo/`, `public/streamers/trianiss/`); Kick posters in `public/futuras-promesas/`; trending clips and posters in `public/trending/`. Video as WebM, about 1 Mbit/s, 720p, around 10 s loop.
