---
type: roadmap
status: active
date: 2026-10-05
tags:
  - project
  - roadmap
---

# Roadmap

## Content to replace (blocked on the team)
- [ ] Real **events** in `data/events.ts` (all six are samples)
- [x] **Kick** channel for the label: `leolugolive` (2026-10-06)
- [ ] Kick URLs for each artist, if they get their own (`data/artists.ts`)
- [x] **Contact / demo email**: `forestmediarecords@gmail.com` (2026-10-06)
- [ ] Real **trending projects** and their 4–8 s clips in `data/trending.ts` ([[Trending]])
- [x] Real **streamer photos and profiles** for LeoLugoLive and Trianiss (2026-10-06, [[Streamers]])
- [x] **Demo** and **booking** forms send through Resend via `app/api/contact/route.ts` (2026-10-11, [[Forms send through Resend]])
- [x] Resend setup: account, `forestmediarecords.com` verified, `RESEND_API_KEY` in Vercel Production (2026-10-11)
- [ ] Legal review of [[Legal pages]]; NIT and address
- [ ] Spotify / YouTube links per artist (`listen` in `data/artists.ts`)
- [x] Real **artist profiles and bios**: all four artists (2026-10-09); pending: join year for RS el Italiano and Nikosan
- [ ] **Social links**: label Instagram done (2026-10-07); YouTube done (2026-10-13); SoundCloud done (2026-11-02); artist socials: Lentino, RS el Italiano and Nikosan (Instagram, 2026-10-17) done, Lowkey pending ([[Follow us]])
- [x] Images of the Kick channel that supports the company: Futuras Promesas posters and LeoLugoLive photo (2026-10-06)

## Fixes and polish
- [x] Hero button copy fixed: "Forma parte de Forest Media Récords" / "Become part of Forest Media Récords" (2026-10-06)
- [x] Hero primary button points to `#demos` (2026-10-06)
- [x] Hero video stays a loop with no pause button (decided: [[Hero video loop without controls]])
- [x] **Secondary heat strip** turned on: soonest `main: false` event, both hero modes (2026-10-08)
- [ ] New RS photos (`RS1–3.avif`) are well lit but still use `lift: 2.1` (sizes fixed 2026-10-06)
- [x] Demo deploy on Vercel: https://forestmr.vercel.app (2026-10-06)
- [x] Domain **forestmediarecords.com** bought on Vercel, attached and set as `metadataBase` (2026-10-07, [[Deploy on Vercel]])
- [ ] Optional: make `www` and `forestmr.vercel.app` redirect to `forestmediarecords.com` (Vercel → Settings → Domains)
- [ ] Move to Vercel Pro before the public launch (Hobby is non-commercial); taking money through [[Support]] makes this urgent
- [x] Repo connected to Vercel: pushes to `main` deploy automatically (confirmed 2026-10-12; one push, `a5d69ef`, was missed by the webhook and deployed by hand)
- [ ] Clean unused assets: `source/artists/lowkey1-screenshot.avif` (original screenshot), `source/hero/videoloop.webm` (5.7 MB original; source of the trending clips), `source/artists/leolugo1-screenshot.avif` (original screenshot of the cropped portrait), `source/hero/videoloop-poster.webp.json`
- [ ] Align font sizes with the `DESIGN.md` type ramp (detector flags about 45 sizes)
- [ ] Replace the create-next-app `README.md`
- [ ] Commit the work since `57d4b6f`

- [ ] Leo's corrected bio, if it differs from the current one
- [x] **Team section** "Nuestro equipo" at the end of the page (2026-11-29, [[Team]])
- [x] **Joya oculta** weekly section, built and hidden until the first week (2026-12-04, [[Joya oculta]])
- [x] Joya oculta: the first gem, RS el Italiano's "Messi", out Thursday 10 December (2026-12-06, [[Joya oculta]])
- [ ] Team: the rest of the staff ([[Team]]); Daniel Colorado's bio done 2026-11-29

## Next features (ideas, not committed)
- [ ] **Share the song of the week to Instagram stories** (planned by the team, 2026-12-06; [[Joya oculta]]): a "Compartir en Instagram" button that makes a 1080×1920 story image ("La joya de la semana en FMR", cover, title, artist) and opens the phone's share sheet. Check before building: from a website, the share sheet can pass the image to Instagram, but the Spotify link probably has to be added by the visitor as a link sticker (we can copy it for them first); confirm against Instagram's current docs. Desktop fallback: download the image.
- [ ] [[Support]] goes live: Bre-B key, holder and QR are in `data/support.ts` (2026-11-26, branch `feat/donation-system`); left: a test transfer, the refund wording, the merge, and later the PayPal button and the spending list
- [ ] Support: `?admin` form to update the supporters board without a deploy, if updates become frequent ([[Top supporters are listed by consent and edited by hand]])
- [ ] Support payment gateway (PayPal Checkout + Wompi) once contributions justify the fees: `prompts/002-support-gateway-paypal-wompi.md` ([[Support starts with Bre-B and PayPal, gateway later]])
- [ ] Artist detail pages (bio, releases, gallery) as the roster grows
- [ ] Live Kick status (only if Kick exposes a reliable API)
- [ ] Vercel project + custom domain ([[Deploy on Vercel]])
- [ ] Put the Tiraderas grand final back on the hero (`main: true` on `tiraderas-final` in `data/events.ts`) as Sat 5 Dec 2026 gets close.
