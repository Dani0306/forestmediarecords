---
type: index
status: active
date: 2026-10-05
tags:
  - index
---

# Forest Media Récords

Working vault for the **Forest Media Récords** website: a bilingual (ES/EN) label site for a Medellín music company that develops artists, supported by Kick for streaming and content.

> [!tip] Start here
> New session? Read [[Overview]], then [[Roadmap]] for what's next and [[Open questions]] for what's blocked.

## Project
- [[Overview]]: what the site is, who it serves, what success looks like
- [[Tech stack]]: Next.js 16, React 19, Tailwind 4, fonts, tooling
- [[Architecture]]: folders, components, data flow, client-side i18n
- [[Conventions]]: code, copy, content and design rules
- [[Content guide]]: how to update events, artists, Kick links and copy
- [[Roadmap]]: next steps and placeholders to replace
- [[Open questions]]: things only the team can answer

## Design
- [[Design system]]: the forge world, tokens, signature components

## Features (page order)
1. [[Hero]]
2. [[Joya oculta]] ("La joya oculta de esta semana", shows when `data/joyaOculta.ts` holds the week's songs)
3. ~~[[Mundial de Tiraderas]]~~ off the page since 2026-12-10 (tournament over; since 2026-12-11 summed up in the [[Kick section]])
4. [[Agenda]]
5. [[Artists]]
6. [[Trending]]
7. [[Top songs]]
8. [[Studio]]
9. [[Kick section]] ("Lo más reciente en Kick": leads with the Mundial de Tiraderas 2026 and its champion; [[Futuras Promesas 4]] is an earlier edition)
10. [[Streamers]]
11. [[Demo form]]
12. [[Support]] (shows when `data/support.ts` holds a way to give; the Bre-B details are filled since 2026-11-26)
13. [[Follow us]]
14. [[Team]] ("Nuestro equipo": everyone at the label, name, position and bio)
15. [[404 page]] ("Pista no encontrada": a record with its needle in the last groove, and a tracklist back)

Past sections: [[Cantina de Trianiss]] (removed 2026-11-29, now a trending card), [[Releases]] and [[La forja]] (removed 2026-12-06, see [[Lo nuevo and La forja leave the page]]).

Around the page: [[Navigation and footer]], [[Chat assistant]], [[Legal pages]] (`/privacidad`, `/terminos`, cookie notice), [[Bilingual copy]].

## Decisions
![[Decisions.base]]

## Log
Daily notes live in `Daily/`. Latest: [[2026-10-06]]
