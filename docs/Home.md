---
type: index
status: active
date: 2026-10-05
tags:
  - index
---

# Forest Media Récords

Working vault for the **Forest Media Récords** website: a bilingual (ES/EN) label site for a Medellín music company that develops artists.

> [!tip] Start here
> New session? Read [[Overview]], then [[Roadmap]] for what's next and [[Open questions]] for what's blocked.

## Project
- [[Overview]]: what the site is, who it serves, what success looks like
- [[Tech stack]]: Next.js 16, React 19, Tailwind 4, fonts, tooling
- [[Architecture]]: folders, components, data flow, client-side i18n
- [[Conventions]]: code, copy, content and design rules
- [[Content guide]]: how to update events, artists, streams and copy
- [[Roadmap]]: next steps and placeholders to replace
- [[Open questions]]: things only the team can answer

## Design
- [[Design system]]: the forge world, tokens, signature components

## Features (page order)
1. [[Hero]]
2. [[Demo form]] ("Envía tu música")
3. [[Studio]] ("Reserva el estudio")
4. [[Agenda]] (only while an event is upcoming or live)
5. [[Joya oculta]] ("La joya oculta de esta semana", shows when `data/joyaOculta.ts` holds the week's song)
6. [[Artists]], each with their [[Top songs]]
7. [[Team]] ("Nuestro equipo", a folded row)
8. [[Support]] ("Apoya a Forest", a folded row; shows when `data/support.ts` holds a way to give)

Why this order: [[Home led by two actions, no permanent Kick content]].

Past sections: [[Kick section]], [[Streamers]], [[Trending]] and [[Follow us]] (removed 2026-12-19), [[Mundial de Tiraderas]] (off the page since 2026-12-10), [[Futuras Promesas 4]], [[Cantina de Trianiss]] (removed 2026-11-29), [[Releases]] and [[La forja]] (removed 2026-12-06, see [[Lo nuevo and La forja leave the page]]).

Also: [[404 page]].

Around the page: [[Navigation and footer]], [[Chat assistant]], [[Legal pages]] (`/privacidad`, `/terminos`, cookie notice), [[Bilingual copy]].

## Decisions
![[Decisions.base]]

## Log
Daily notes live in `Daily/`. Latest: [[2026-10-06]]
