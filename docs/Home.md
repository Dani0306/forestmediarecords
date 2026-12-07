---
type: index
status: active
date: 2026-10-05
tags:
  - index
---

# Forest Media Récords

Working vault for the **Forest Media Récords** website: a bilingual (ES/EN) label site for a Medellín music company that develops emerging artists, supported by Kick for streaming and content.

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
3. [[Releases]]
4. [[Mundial de Tiraderas]]
5. [[Futuras Promesas 4]]
6. [[Agenda]]
7. [[Trending]]
8. [[Artists]]
9. [[Top songs]]
10. [[Streamers]]
11. [[Kick section]]
12. [[La forja]]
13. [[Support]] (shows when `data/support.ts` holds a way to give; the Bre-B details are filled since 2026-11-26)
14. [[Studio]]
15. [[Demo form]]
16. [[Follow us]]
17. [[Team]] ("Nuestro equipo": everyone at the label, name, position and bio)

Past sections: [[Cantina de Trianiss]] (removed 2026-11-29, now a trending card).

Around the page: [[Navigation and footer]], [[Chat assistant]], [[Legal pages]] (`/privacidad`, `/terminos`, cookie notice), [[Bilingual copy]].

## Decisions
![[Decisions.base]]

## Log
Daily notes live in `Daily/`. Latest: [[2026-10-06]]
