---
type: feature
status: built
date: 2026-11-29
code: "components/Team.tsx"
tags:
  - feature
related:
  - "[[Artists]]"
  - "[[Streamers]]"
  - "[[Navigation and footer]]"
  - "[[Chat assistant]]"
---

# Team

**Code:** `components/Team.tsx`, `data/team.ts`, copy in `team` (`lib/dictionary.ts`), styles under "Team" in `app/globals.css`. Prompt: `prompts/005-team-section.md`.

## What it does
"Nuestro equipo" / "Our team", anchor `#equipo`, the last section of the page (after [[Follow us]], before the footer). It lists everyone on the team with name, position and bio, with no photos.

**Since the 2026-11-29 redesign** (`prompts/006-team-tabs-redesign.md`, the user's pick of three horizontal layouts): one rail of equal tabs, each a **touchmark** (initials struck in a die) over the name, grouped under area labels (Dirección, Administración y asuntos legales, Artistas, Producción musical, Streaming, Estrategia e investigación, Desarrollo). The chosen person fills one steel plate below: role, name, full name, facts (whatever is on file: born, hometown, city, genres…), full bio and a link to the roster or Kick channel, plus a "01 / 09" counter with arrows. The rail is a tablist (←/→, Home, End) and scrolls sideways on phones. The first version (vertical roll with a big founder plate) was dropped because the founder stood out too much: priority is now only order (Juan first, selected on load) and a small "Fundador" tag.

Members today (11): Juan Maldonado López, "Forest" (Fundador y CEO) and Leonardo Lugo, LeoLugoLive (Cofundador y streamer) in Dirección; Andrea Daza Giraldo (Gerente de Administración y Asuntos Legales, area "Administración y asuntos legales", added 2026-12-11, bio from her own list of duties, moved to prose); Lentino, RS el Italiano, Leykan, Lowkey (Artistas); Nikosan (Producción musical); Trianiss (Streaming); Jose Manuel Chaverra (Estrategia e investigación, added 2026-12-07, bio from his own text); Daniel Colorado (Desarrollo: Director de Producto Digital y Operaciones · Desarrollador de software, bio added 2026-11-29).

- Artists and streamers are **references**: their role, facts and bio come from `data/artists.ts` / `data/streamers.ts` ([[Team members reference artists and streamers]]); an entry's `role` can override the role on the team list only (Leo). Juan, Jose Manuel and Andrea are `from: "own"` entries. The developer reads `site.credits`.
- Motion: the rail's touchmarks are struck in on scroll; choosing someone strikes the plate's mark and wipes the copy in. Off under reduced motion.
- The footer links to it ("Equipo"); there is no main-nav entry, by request (low priority).
- The [[Chat assistant]] knows the team (`teamInfo()` in `lib/assistantContext.ts`), including Juan's full bio and the co-founder.

## Open issues
- [x] Daniel Colorado's bio, Spanish title and facts (2026-11-29, from Daniel)
- [ ] Co-founders and the rest of the team: names, positions, bios

## Decisions
- [[Team members reference artists and streamers]]

- 2026-12-19 ([[Home led by two actions, no permanent Kick content]]): a folded row at the end of the home (`components/MoreSections.tsx`), closed by default; any link to `#equipo` opens it. Streamers lost their channel link.
