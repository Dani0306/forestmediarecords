# 008 · Share the song of the week to an Instagram story

**Date:** 2026-12-06 · **Branch:** `feat/joya-story` · **Status:** built

## Goal
A visitor on their phone taps "Compartir en historia" in "La joya oculta de esta semana" and gets a ready-made 1080×1920 story image ("La joya de la semana en FMR": cover, title, artist), opens it in Instagram as a story, and adds the Spotify link with Instagram's link sticker. The site copies that link for them first. Every week's image is made automatically from `data/joyaOculta.ts`, so there's nothing extra to prepare.

## Changes while building
- Satori can't decode WebP ("u2 is not iterable"), and reading the cover from a path built from data made the build trace the whole project into the server bundle. So the story reads fixed files: `assets/story/logo-120.png` and `assets/story/cover.jpg`, with that cover's Thursday in `cover.json`; on a mismatch it prints the title. The weekly processing writes them (`data/joyaOculta.ts`, `joya-semana/README.md`). The `storyCover` field from the plan was dropped.
- Fonts: Latin-subset TTF instances from Google Fonts' `text=` API (Saira Stencil 800 at width 70, 26 KB; Martian Mono 400 at width 87.5, 19 KB), with their OFL licences.
- Images are ~570 KB each, static (● in the build).
- No `Cache-Control` header: the static route already caches at the CDN, and `?v=<from>` busts last week's copy in the browser.

## Changes after release (2026-12-06, team)
- The copy-link step and the link-sticker advice are gone. Without the clipboard, the image is loaded while the button is on screen (only where `navigator.canShare` exists), and one tap shares it. The panel now appears only while the image isn't ready (second tap), or as the fallback (press-and-hold image, download) or the error. Removed copy: `shareStep1`, `shareStep1Manual`, `shareStep3`, `copyLink`.
- Cost: about 570 KB loaded for visitors whose browser can share files, once the button is on screen.

## Docs read
- **Meta, "Sharing to Stories"** (developers.facebook.com/documentation/instagram-platform/sharing-to-stories.md, updated 2026-06-30): "You can integrate sharing into your **Android and iOS apps**". It works through Android intents (`com.instagram.share.ADD_TO_STORY`) or the iOS scheme `instagram-stories://share`. A Facebook App ID has been required since January 2023, and its fields are a background image or video, a sticker and colours, with **no link field**. Background images must be at least 720×1280, ratio 9:16 or 9:18, JPG or PNG. **Conclusion:** a website can't use it, and nothing (not even a native app) can attach the link for the visitor.
- **MDN `Navigator.share()` / `canShare()`**: `share()` needs **transient activation** (a fresh tap) and rejects with `NotAllowedError` without one. It accepts `files` (`image/png` is a shareable type). `canShare({ files })` says whether this browser can share files, and file sharing is "limited availability". Desktop browsers mostly can't.
- **WebKit, "The User Activation API"** and WebKit bug reports: on Safari, async work between the tap and `share()` (a network fetch, image processing) can use up the activation, and `share()` then fails. Hence the two-tap flow below.
- **Next 16 `ImageResponse`** (`node_modules/next/dist/docs/01-app/03-api-reference/04-functions/image-response.md`): flexbox and a subset of CSS only (no grid), and **500 KB maximum bundle** including fonts and images. Fonts are **ttf/otf/woff only**, read once at module scope. **Route handlers** (`03-file-conventions/route.md`): `GET` is dynamic by default since v15, and `generateStaticParams` prerenders it at build.

## Code inspected
- `components/JoyaOculta.tsx`: the details column's action row (steel play, hot Spotify, steel YouTube). The share button joins it.
- `data/joyaOculta.ts`: `joyaOculta.song` (title, artist, cover, spotify), `weekLabel()`, `joyaLive()`. The story reads all of it.
- `components/icons.tsx`: `Instagram`, `Copy`, `Check` exist.
- `app/preview/joya-oculta/page.tsx`: the preview route with `?joya=` states. Share states get added there.
- `lib/usePreviewPlayer.ts`: unaffected.

## Decisions and assumptions
- **Decision: share through the phone's share menu; the visitor adds the link sticker.** **Rejected:** Meta's Sharing to Stories API. It's for native apps only, needs a Facebook App ID, and has no link field, so it can't be used from a website and wouldn't add the link anyway.
- **Decision: the story image is made at build time by `next/og` (`ImageResponse`) in a route handler, prerendered for `es` and `en` with `generateStaticParams`.** It's served as a static file, it changes automatically when the week's song changes (each update deploys anyway), and it needs no new dependency. **Rejected:**
  - Drawing it in the browser on a canvas: hand-written drawing code, font-loading timing, and the work happens right when Safari needs the tap.
  - Rendering it with Playwright during the weekly processing: a manual step that goes stale if someone edits the data by hand, plus a new dev dependency.
- **Decision: two taps.**
  - **Tap 1**, "Compartir en historia": copies the Spotify link (clipboard needs a tap), starts loading the image and opens a small inline panel with three steps.
  - **Tap 2**, "Compartir imagen": calls `navigator.share({ files })` with its own fresh tap.
  - **Rejected:** a single tap that copies and shares at once, with the image prefetched for every visitor. Safari may refuse `share()` once the clipboard call has used the tap, and prefetching ~1 MB for everyone who scrolls past is wasteful.
- **Decision: fallback when the browser can't share files** (desktop, Firefox, and probably Instagram's or TikTok's in-app browser): the panel shows the image itself ("Mantén presionada la imagen para guardarla"), a "Descargar imagen" link and the copy-link button. **Rejected:** hiding the button there. Visitors arriving from Instagram's in-app browser are exactly the ones who'd share.
- **Assumption:** the story text is Spanish for Spanish visitors ("La joya de la semana en FMR") and English for English visitors ("Song of the week on FMR"), as you described it.
- **Assumption:** shares aren't counted (no tracking; analytics stays consent-only).
- **To verify while building:**
  - Satori may not decode WebP. If it doesn't, the weekly processing also writes a JPEG of the cover, and `JoyaSong` gets an optional `storyCover`.
  - The fonts must fit the 500 KB budget. Subset Saira Stencil and Martian Mono to Latin glyphs, and measure.

## Files to touch
- `app/joya/story/[lang]/route.tsx`: create. `ImageResponse` 1080×1920 PNG, `generateStaticParams` → `es`, `en`, `dynamicParams = false`, `Cache-Control` for a week. A 404 when there's no song.
- `assets/fonts/`: create. Saira Stencil (800) and Martian Mono (400) TTF, Latin subset, plus their OFL licence files.
- `components/joya/ShareStory.tsx`: create. The button, the inline panel, the share/clipboard logic and the fallbacks.
- `components/JoyaOculta.tsx`: edit. Add `<ShareStory />` to the action row.
- `lib/dictionary.ts`: edit. `joya.share*` copy (ES/EN).
- `app/preview/joya-oculta/page.tsx`: edit. `?share=open|ready|unsupported|error`.
- `lib/assistantContext.ts`: edit. One line: the gem can be shared to a story from its section.
- `DESIGN.md`, the vault (see below).

## Requirements
1. The button "Compartir en historia" (steel, Instagram mark) sits in the gem's action row whenever the song is out; it's never the hot action.
2. Tap 1:
   - Copies `song.spotify` to the clipboard. On success, step 1 reads "Copiamos el enlace de Spotify" with a check. On failure, it shows a "Copiar enlace" button instead.
   - Opens the panel and starts loading `/joya/story/<lang>?v=<from>` (the `?v=` busts last week's copy from the cache).
3. While the image loads, "Compartir imagen" is disabled and shows "Preparando la imagen…". If it fails, a steel error line appears with "Reintentar".
4. Tap 2:
   - If `navigator.canShare({ files: [file] })` is true, `navigator.share({ files: [file] })` opens the phone's share menu. The file is named `joya-de-la-semana-<title>.png`.
   - If the visitor closes the menu (`AbortError`), nothing changes.
   - If share is unsupported or rejected, the panel switches to the fallback.
5. Fallback: the panel shows the image (with "Mantén presionada la imagen para guardarla"), "Descargar imagen" (a `download` link) and "Copiar enlace".
6. The panel's three steps:
   - "Copiamos el enlace de Spotify."
   - "Toca «Compartir imagen» y elige Instagram → Historia."
   - "En tu historia, agrega el sticker de enlace y pégalo."

   They're numbered 01–03 because the order matters.
7. The story image (1080×1920), with all key content inside Instagram's safe area (roughly 250 px clear at the top and bottom):
   - Logo and "La joya de la semana" in stencil, with "en FMR" in glow.
   - The week in mono.
   - The cover, large (about 720 px), with the record standing out of its top and the artist's divider tab.
   - The title in big stencil and the artist in glow mono.
   - A clear band about 220 px tall where the link sticker can go (no text in it).
   - A footer line in mono: "Escúchala en Spotify · forestmediarecords.com".
   - On forge black with a low ember radial glow. No blur (Satori can't), no grid.
8. The routes are static at build (shown as ○/● in `npm run build`), each image under about 1.2 MB, and the route bundle under 500 KB.
9. Keyboard and screen readers: the panel is a disclosure (`aria-expanded` on tap 1's button); status changes are announced (`role="status"`); every control has visible focus and a 44 px target.
10. Reduced motion: the panel opens instantly.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| `joya.share` | Compartir en historia | Share to your story |
| `joya.shareTitle` | Súbela a tu historia | Post it to your story |
| `joya.shareStep1` | Copiamos el enlace de Spotify. | We copied the Spotify link. |
| `joya.shareStep2` | Toca «Compartir imagen» y elige Instagram → Historia. | Tap “Share image” and choose Instagram → Story. |
| `joya.shareStep3` | En tu historia, agrega el sticker de enlace y pégalo. | In your story, add the link sticker and paste it. |
| `joya.shareImage` | Compartir imagen | Share image |
| `joya.preparing` | Preparando la imagen… | Getting the image ready… |
| `joya.copyLink` / `joya.copied` | Copiar enlace / Enlace copiado | Copy link / Link copied |
| `joya.download` | Descargar imagen | Download image |
| `joya.hold` | Mantén presionada la imagen para guardarla. | Press and hold the image to save it. |
| `joya.shareError` | No se pudo preparar la imagen. | The image didn't load. |
| `joya.retry` | Reintentar | Try again |
| Story image | La joya de la semana · en FMR · Escúchala en Spotify | Song of the week · on FMR · Listen on Spotify |

## Design and motion
- **On the site:** the button is a steel `.btn` with the ember Instagram mark, after YouTube. The panel opens inline under the action row (not a modal). It's a steel `.plate` with a cold heat line on top and the three numbered steps on iron hairlines (mono index, Archivo line, a check when done). "Compartir imagen" is the panel's one hot action; "Copiar enlace" and "Descargar imagen" are steel. On phones it spans the column. It opens with the existing hammer-ease height transition, instantly under reduced motion.
- **The image:** the forge world in one frame:
  - forge-black ground with soot grain (a pre-rendered PNG tile if Satori can't do the SVG noise);
  - an ember radial glow behind the sleeve;
  - the sleeve with a 3px corner, hairline ring and deep drop shadow;
  - the record as concentric rings (Satori has no repeating gradients);
  - the divider tab in ember, Saira Stencil for the words, Martian Mono for the readouts, a heat bar under "en FMR".
- **States** (preview URLs): closed; open with the image loading (`?share=open`); ready (`?share=ready`); unsupported, the fallback (`?share=unsupported`); error (`?share=error`).

## Security, privacy and money
- Nothing is collected or stored. The clipboard is written only on a tap, with a public link. No third-party script, SDK or App ID; Instagram is the visitor's own app, reached through their phone's share menu. Nothing to add to `data/legal.ts` or `.env.example`.

## Cost impact
- None. Two PNGs are generated per deploy (static, served from the CDN, no function call per request). A visitor downloads about 1 MB only after tapping "Compartir en historia".

## Vault updates
- `docs/Features/Joya oculta.md` (sharing), `docs/Decisions/Stories are shared as an image, the visitor adds the link.md`, today's daily note, roadmap (tick the item), `DESIGN.md` (the share panel and the story frame).

## Acceptance criteria
- [ ] `/joya/story/es` and `/joya/story/en` return a 1080×1920 PNG of the current gem, static at build.
- [ ] On an iPhone (Safari) and an Android phone (Chrome): tap 1 copies the link and opens the panel; tap 2 opens the share menu with the image; choosing Instagram → Story loads it; the link sticker accepts the pasted link.
- [ ] Desktop and in-app browsers get the fallback (image, download, copy link).
- [ ] Every preview state renders; keyboard, screen reader and reduced motion work; 390px has no horizontal scroll.

## Checks
- [ ] `npx tsc --noEmit`, `npm run lint` (changed files), `npm run build` (the routes static, bundle under 500 KB)
- [ ] Open both images and check the safe areas
- [ ] Click-through on `/preview/joya-oculta` with every `?share=` state, 390px and 1440px, ES/EN; impeccable detector
- [ ] Vault check

## Manual test steps (on real phones: I can't test Instagram from here)
1. Deploy a preview, or run `npm run dev` with your phone on the same Wi-Fi (`http://<your-Mac's-IP>:3000/preview/joya-oculta?real=1`).
2. iPhone, Safari: tap "Compartir en historia", check the link is copied, tap "Compartir imagen", choose Instagram → Historia, add the link sticker, paste, post to "Amigos cercanos" (or just stop before posting).
3. Android, Chrome: the same.
4. Open the page inside Instagram (send yourself the link in a DM and open it): the fallback should show the image to hold-and-save.
5. Desktop: "Descargar imagen" downloads the PNG.
