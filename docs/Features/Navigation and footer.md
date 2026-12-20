---
type: feature
status: built
date: 2026-10-05
code: "components/SiteNav.tsx, components/SiteFooter.tsx"
tags:
  - feature
related:
  []
---

# Navigation and footer

**Code:** `components/SiteNav.tsx, components/SiteFooter.tsx`

## What it does
Fixed nav: vinyl logo (`brand/logo-512.webp`, spins on hover), "FOREST" + "MEDIA RÉCORDS" (mobile shows "MD"), stencil anchor links, ES/EN switch, Kick button; full-screen menu below `lg`. Links point to `/#section` so they work from the legal pages too. In the desktop bar "Tendencia" ([[Trending]]) and "Streamers" ([[Streamers]]) show from 1280px and "Estudio" ([[Studio]]) from 1440px, because the bar is full below that; all links are always in the menu and footer. Footer: logo, name, tag "Forjado en Medellín", anchor links, socials (from `data/site.ts`), links to the [[Legal pages]] and "Preferencias de cookies", "Con el apoyo de Kick", coordinates.

- **Maker's mark** (2026-10-12): a credit band at the end of the footer, above the legal row, for the site's designer and developer, Daniel Colorado: "Desarrollador de software oficial de Forest Media Récords", Digital Product & Operations Director · Digital Systems & Software, with a "DC" stamp that heats on hover and icon links to his website (danielcolorado.dev, a globe icon first in the row, added 2026-10-18), Instagram, LinkedIn and email (danielcolorado.dev@gmail.com). Data in `site.credits`.
- **Support link** (2026-11-22): "Apoyar" / "Support" to `/#apoyar` in the nav (desktop bar from 1600px, always in the menu) and the footer, shown only when [[Support]] is live.

## Open issues
- [x] Socials: Instagram, YouTube and SoundCloud live (see [[Follow us]])

## Decisions
none

## Simplified, 2026-12-19 ([[Home led by two actions, no permanent Kick content]])
- **Two actions always in view** (`components/QuickActions.tsx`, rendered by `SiteNav`): header buttons from 1024px; below that a fixed bar (`z-40`). An IntersectionObserver hides the bar while `#demos`, `#estudio` or the footer is on screen, and sets `data-form-on` on `<html>`, which also hides the chat button.
- `--bar` in `app/globals.css` is the bar's height (0 on desktop, safe area included). `.hero-gutter`, the chat button and the cookie notice use it.
- **Menu**: Artistas, Agenda and Joya oculta (only while they are on the page), and "Más" (Equipo, Apoyar). The phone menu lists everything, the two actions first. From 1024 to 1279px the small "Media Récords" leaves the logo, so every link fits with an event on.
- `lib/homeSections.ts` (`useHomeSections()`) is the one place that says whether the agenda and the gem are on the page; header, footer, 404 and heroes use it.
- **Footer**: Instagram, YouTube and SoundCloud large; the Kick line is gone.
