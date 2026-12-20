@AGENTS.md

# Forest Media Récords — website

Marketing and information site for **Forest Media Récords**, a music production company based in **Medellín, Colombia**. Its main focus is **developing artists**. Kick (the streaming platform) supports its streaming and content creation, but since 2026-12-19 the site carries **no permanent Kick content**: a stream is promoted as a temporary `main: true` event (how-to in `data/events.ts`).

## What the site must do

- Introduce the company and its mission of developing artists.
- Show the artist roster.
- Give detailed, up-to-date information about **upcoming events, concerts, streams** and other activity (releases, content drops, and so on).
- Keep "Envía tu música" (`#demos`) and "Reserva el estudio" (`#estudio`) in view at all times (`components/QuickActions.tsx`). Page order: hero, demo form, studio, agenda (only with an upcoming event), joya oculta, artists with their top songs, folded rows for team and support. Don't add permanent sections back without asking.
- Look modern and striking: high-end visual design with **stunning, purposeful animations**. Design quality is a core requirement, not an extra.

## Project knowledge: the `docs/` Obsidian vault

`docs/` is the team's Obsidian vault and the project's memory. Start a session by reading `docs/Home.md`, then `docs/Project/Roadmap.md` and `docs/Project/Open questions.md`. Vault rules live in `docs/CLAUDE.md`.

**Keep the vault updated as we build.** After a meaningful change: update the affected `docs/Features/` note, add a `docs/Decisions/` note for durable choices, append a log bullet to today's `docs/Daily/YYYY-MM-DD.md`, and update the roadmap or open questions.

## Sources of truth

- `PRODUCT.md`: product truth (users, purpose, principles).
- `DESIGN.md` + `.impeccable/design.json`: design system (forge world, tokens, components). Update when a durable pattern changes.
- `.impeccable/surfaces/app-page-tsx.md`: the landing page's direction contract.
- `data/events.ts`, `data/artists.ts`, `data/site.ts`, `data/streamers.ts` (bios for the team section), `data/studio.ts` (prices), `data/releases.ts` (new releases), `data/topSongs.ts` (top 3 songs per artist, a strip under each artist), `data/futurasPromesas.ts` (Futuras Promesas 4: competitors and guest judge; `data/kick.ts` and `data/cantina.ts` are records of past events, not shown), `data/legal.ts` (privacy and terms), `data/support.ts` ("Apoya a Forest": Bre-B key, PayPal button, spending list; the section stays hidden while it is empty), `data/joyaOculta.ts` ("La joya oculta de esta semana": one song every Thursday, picked by the team; hidden while `song` is null and until 00:00 Medellín on its `from` Thursday; the team drops the cover and fragment in `joya-semana/`, and Claude processes them into `public/joya/<thursday>/` plus the story cover `assets/story/cover.jpg` + `cover.json`; visitors can share it as an Instagram story, an image made at build time by `app/joya/story/[lang]/route.tsx`): all content. Sending: `lib/demo.ts` and `lib/booking.ts` post to `app/api/contact/route.ts`, which emails the contact inbox through Resend (needs `RESEND_API_KEY` in Vercel; see `.env.example`). `lib/dictionary.ts`: all copy, ES and EN.

## Skills

- **impeccable**: all UI/design work (`/impeccable <command>`: polish, critique, audit, optimize, animate…). Its design detector hook runs after UI edits.
- **Obsidian vault**: `obsidian-markdown`, `obsidian-bases`, `json-canvas`, `obsidian-cli` (official, by kepano); `obsidian-daily` (daily log), `obsidian-gardener` (links and orphans), `obsidian-ask` (answer from the vault with citations), `obsidian-capture` (clip sources into notes), `obsidian-vault-setup`; `defuddle` and `knap` for web-to-note capture. All live in `.claude/skills/` (official ones copied from github.com/kepano/obsidian-skills, MIT; the rest written for this vault). Vault check: `python3 .claude/skills/obsidian-gardener/scripts/check_vault.py docs`.

## Stack

- Next.js 16 (App Router, `app/`). It has breaking changes compared with older versions, so read `node_modules/next/dist/docs/` before writing Next-specific code (see AGENTS.md).
- React 19, TypeScript, Tailwind CSS v4 (`@import "tailwindcss"` + `@theme` in `app/globals.css`; there is no `tailwind.config`). Custom classes live in `@layer components`.
- Fonts via `next/font/google`: Saira Stencil, Martian Mono, Archivo.
- Scripts: `npm run dev`, `npm run build`, `npm run lint`. Judge performance on `npm run build && npm start`, not on `next dev`.
- Analytics: Vercel Web Analytics (`components/SiteAnalytics.tsx`), loaded only after the visitor accepts all cookies; enable it in the Vercel dashboard (project → Analytics).
- Deployment: Vercel project `dani0306s-projects/forestmr`, live at **https://forestmediarecords.com** (domain bought on Vercel 2026-10-07; `www.` and `forestmr.vercel.app` also serve it). The GitHub repo `Dani0306/forestmediarecords` is connected: every push to `main` deploys to production. If a push doesn't show up (no new deployment in Vercel), deploy manually with `npx vercel@latest --prod` (the global CLI 41 is too old) or use Redeploy in the Vercel dashboard. `metadataBase` in `app/layout.tsx` is the domain. `.vercelignore` keeps `docs/`, `.impeccable/` and unused originals out of the upload.
- Live links: Kick channel `https://kick.com/leolugolive` (stream events only), email `forestmediarecords@gmail.com`, WhatsApp `+57 304 464 6964` (`site.whatsapp`; so far only the chat assistant uses it) Instagram `https://www.instagram.com/forestmediarecords/` and YouTube `https://www.youtube.com/@forestmediarecords` (the video hero's second button) and SoundCloud `https://soundcloud.com/forest-media-records` (all in `data/site.ts`).

## Brand assets (`public/`)

- `public/brand/logo.png` (1254×1254, used for Open Graph) and `logo-512.webp` (used in the UI): chrome "FR" monogram with a stag head and roots on a vinyl record. Keep it intact.
- Artist photos (AVIF) in folders: `public/artists/lentino/lentino-1–5.avif`; `public/artists/rs-el-italiano/rs-main.avif` + `rs-estudio-1–4.avif` for RS el Italiano (slug `renzo`); `public/artists/lowkey/` for Lowkey; `public/artists/nikosan/nikosan-1–3.avif` for Nikosan (producer). Each photo can set `focus` (object-position) when the subject sits low or off-centre. `lift` in `data/artists.ts` brightens dark stage shots. Paths are case-sensitive on Vercel (`/RS/`).
- **Only media the page shows lives in `public/`** (2026-12-19). 48 unused files went to the Trash (`~/.Trash/forestmr-unused-media-2026-12-19`) and are also in git before that date: the Futuras Promesas and Tiraderas pictures, the streamers' photos, the FMR Club poster, the F.M.R and "Por Deporte" hero loops, the F.M.R cover, and all of `source/`. `data/streamers.ts`, `data/tiraderas.ts`, `data/futurasPromesas.ts`, `data/kick.ts` and `data/cantina.ts` still name some of them: restore the file before showing one again. With no lead release, the video hero plays the newest release's loop.
- Videos ship as **two files**: an H.264 MP4 (`-movflags +faststart`, yuv420p; iPhones only play this) listed first, and the WebM as fallback. Encode MP4s with ffmpeg (installed via Homebrew 2026-10-09).
- "Feliz Navidad" hero background (since 2026-12-19, RS el Italiano): an 8.2 s loop of three shots from the official video, no audio, in two cuts: `public/hero/hero-feliz-navidad.webm/.mp4` (wide) and `hero-feliz-navidad-tall.webm/.mp4` (720×1080, reframed on him, for phones and upright tablets), each with a `-poster.webp`; cover `public/releases/feliz-navidad-cover.webp`. Set as `heroVideo` (+ `tall`) in `data/releases.ts`, shown by `components/SongHero.tsx`. Original in the git-ignored `marketing/rs-feliz-navidad/`.

## Content rules

- Never invent events, dates, venues, release titles, streaming stats, testimonials, bios or social links. The site is live (since 2026-10-10 it carries no sample content): leave a section empty (it has an empty state) rather than add placeholder items. `sample: true` still exists for a clearly tagged exception.
- Keep content in the `data/` files and copy in `lib/dictionary.ts` (both languages), never hard-coded in components.
- The site is bilingual: Spanish by default, English toggle (client-side, `lib/i18n.tsx`).
