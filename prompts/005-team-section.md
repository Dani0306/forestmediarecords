# 005 · Nuestro equipo (team section)

**Date:** 2026-11-29 · **Branch:** `feat/team-section` · **Status:** built

## Goal
A quiet closing section, after "Síguenos", that lists every person on the Forest Media Récords team with their name, their position in the company and their bio, with no photos. It starts with the people already on file plus the founder and CEO, Juan Maldonado López, and is built so the team can add co-founders and staff by adding one entry to a data file.

## Docs read
- `AGENTS.md`, `CLAUDE.md`, `docs/Home.md`, `docs/Project/Roadmap.md`, `docs/Project/Open questions.md`.
- `PRODUCT.md`, `DESIGN.md` (full), `.impeccable/surfaces/app-page-tsx.md`: forge world, type ramp, the heat-as-state rule, the no-eyebrow rule, the Maker's Mark stamp, Follow Rows.
- No Next.js-specific API is involved (a client component and a data file), so no new framework docs are needed.

## Code inspected
- `app/page.tsx`: section order; the new section goes after `<FollowUs />`.
- `data/artists.ts`: five artists with `name`, `profile.role` and `profile.bio` (ES/EN). The team reads these, not copies of them.
- `data/streamers.ts`: LeoLugoLive (Leonardo Lugo) and Trianiss (Daniel Triana) with role and bio.
- `data/site.ts` → `site.credits`: Daniel Colorado, the developer: name, initials, role, unit. **No bio on file.**
- `components/FollowUs.tsx`: heading block (title left, intro right, a mono caption led by a hairline) and rule-separated rows; reused as the section frame.
- `components/SiteFooter.tsx` + `app/globals.css` `.maker-stamp`: the initials stamp that heats on hover; the team's "touchmarks" extend it.
- `lib/assistantContext.ts`: has `roster()`, `streamersInfo()` and `developer()` but nothing about the founder or the team as a whole.
- `lib/dictionary.ts`: `follow`, `footer` and `nav` blocks; a new `team` block goes in ES and EN.

## Decisions and assumptions
- **Decision:** `data/team.ts` lists members as references (`{ from: "artist", slug: "lentino" }`) or as their own entry (`{ from: "own", … }` for Juan). A small resolver turns them into one shape. **Rejected:** copying the artists' and streamers' bios into the team file. Two copies would drift apart the next time a bio changes.
- **Decision:** concept: the workshop roll. Each person is struck into the plate with a **touchmark**, the initials a smith stamps on their work (the same stamp as the footer's maker's mark). The founder gets a full steel plate; everyone else is a rule-separated row grouped by area, and each row opens to show the bio. **Rejected:** a card grid of people. DESIGN.md rules out card grids, and nine equal cards would make the founder and a guest streamer look the same.
- **Decision:** rows open one bio at a time, inline (a disclosure button with `aria-expanded`). **Rejected:** showing every bio open. That makes about 30 paragraphs at the foot of the page, and the section is meant to be quiet.
- **Decision:** groups, in order: Dirección (Juan), Artistas (Lentino, RS el Italiano, Leykan, Lowkey), Producción musical (Nikosan), Streaming (LeoLugoLive, Trianiss), Desarrollo (Daniel Colorado). A group with nobody in it is not shown, so "Cofundadores" or other areas appear as soon as they get a person.
- **Assumption:** the two streamers count as team members (the site already presents them as "Nuestros streamers"). To drop them, delete their two lines in `data/team.ts`.
- **Assumption:** the developer shows his role (`site.credits.role` · `unit`, in English as in the footer) and no bio, because there is none on file. His row carries a cold "Biografía muy pronto" tag and doesn't open. Writing a bio is not my call.
- **Assumption:** the title is "Nuestro equipo" / "Our team", as requested. Other options for the report: "La cuadrilla" (the crew), "Quienes forjan Forest".
- **Assumption:** no main-nav entry (the section isn't a priority); a footer link "Equipo" only.
- **Content fix:** Juan's bio says "Forest Media Records"; it becomes "Forest Media Récords" (the brand's spelling). The English text is my translation of the Spanish he sent, with no added facts.
- **Monograms:** each member has a `mark` (2 letters) set in the data: JM, LT, RS, LK, LW, NK, LL, TR, DC. They're typographic, not facts; the team can change them.

## Files to touch
- `data/team.ts`: create. Types, the member list, the resolver `teamMembers()` and `teamGroups()`.
- `components/Team.tsx`: create. The section (client component, `useLang()`).
- `app/page.tsx`: edit. Add `<Team />` after `<FollowUs />`.
- `app/globals.css`: edit. `.touchmark` (extends the stamp), row-open styles, the strike-in animation, the disclosure transition, the reduced-motion fallbacks.
- `lib/dictionary.ts`: edit. `team` block (ES and EN), `nav.team` for the footer link.
- `components/SiteFooter.tsx`: edit. Add the "/#equipo" link.
- `lib/assistantContext.ts`: edit. New `team()` section: each person, role and area, plus Juan's bio (others already have theirs in roster and streamers).
- `DESIGN.md`: add a "Team Roll" component entry; `.impeccable/design.json` if it lists components.
- Vault: see below.

## Requirements
1. The section renders after "Síguenos" with `id="equipo"` and a heading in order (h2 for the title, h3 for each name).
2. Every entry in `data/team.ts` shows its name, position and area. An entry linked to an artist or streamer shows the same role and bio as the roster or streamers section, in the current language.
3. Entries with `lead: true` render as founder plates above the roll (one plate full width; two or more share the row on desktop, stack on phones). Juan is the only lead today.
4. The founder plate shows the full first paragraph; the rest open with "Leer biografía completa" / "Read full bio".
5. Each roll row with a bio is a button that opens and closes its bio inline; only one row is open at a time; `aria-expanded` and `aria-controls` are set; it works with keyboard (Enter/Space) and shows a visible focus state.
6. A row without a bio is not a button, shows "Biografía muy pronto" as a cold tag, and has no open state.
7. Artist rows link to the roster ("Ver en artistas"); streamer rows link to their Kick channel ("Ver canal"). The links sit inside the open bio, not in the row header.
8. Groups with no members are skipped. The member count and group count in the caption come from the data.
9. All visible copy comes from the dictionary or the data, in both languages. No photos.
10. Phone width (390px): no horizontal scroll, touch targets ≥ 44px, the role wraps under the name.

## Copy (ES / EN)
| Key | ES | EN |
| --- | --- | --- |
| `team.title` | Nuestro equipo | Our team |
| `team.intro` | Las personas que forjan Forest Media Récords: quienes lo dirigen, quienes hacen la música, quienes la ponen en vivo y quienes construyen lo digital. | The people who forge Forest Media Récords: the ones who run it, make the music, take it live and build the digital side. |
| `team.count` | `{n} personas · {g} áreas` | `{n} people · {g} areas` |
| `team.groups.direccion` | Dirección | Leadership |
| `team.groups.artistas` | Artistas | Artists |
| `team.groups.produccion` | Producción musical | Music production |
| `team.groups.streaming` | Streaming | Streaming |
| `team.groups.desarrollo` | Desarrollo | Development |
| `team.knownAs` | Conocido como | Known as |
| `team.readMore` / `team.readLess` | Leer biografía completa / Ver menos | Read full bio / Show less |
| `team.open` / `team.close` | Ver biografía / Cerrar biografía (accessible names) | Show bio / Close bio |
| `team.soon` | Biografía muy pronto | Bio coming soon |
| `team.toRoster` | Ver en artistas | See in artists |
| `team.toChannel` | Ver canal | See channel |
| `team.facts.*` | Origen · Creció en · Nació · Áreas | Born in · Raised in · Born · Areas |
| `nav.team` | Equipo | Team |

Juan's data (in `data/team.ts`): role "Fundador y CEO" / "Founder and CEO"; known as "Forest"; facts: born 20 April 2005 in Barranquilla, raised in Medellín; areas "Dirección ejecutiva · Marketing · Desarrollo estratégico" / "Executive leadership · Marketing · Strategic development"; the four bio paragraphs as sent (ES) and translated (EN).

## Design and motion
- **Frame:** like "Síguenos": `border-t border-anvil`, the 1440 container, title in headline stencil (`clamp(3.5rem,11vw,6rem)`, width 68) on the left with a mono caption led by a hairline ("09 personas · 05 áreas"), intro on the right, bottom-aligned. No eyebrow.
- **Touchmark (the signature):** a square die with the initials in stencil, a 1px anvil border with an inner bevel (inset hairline), steel letters, 3px corners, on the soot grain. It's the footer `.maker-stamp` grown into a shared class. Founder: about 9rem on desktop and 5.5rem on phones, with a mono "Marca 01" under it. Rows: 3.25rem (52px). Cold at rest; it heats (ember border, glow letters, small ember glow) on hover, on focus, and while its row is open, which is the "being worked" state. Heat stays state: nothing glows at rest.
- **Founder plate:** `.plate` (steel, grain, striations), 4/8 split on desktop: touchmark left; right column: role in glow mono (the artist stage pattern), name in title-to-headline stencil (up to 4.5rem, width 74), "Conocido como Forest" in mono, then the facts as a mono readout list on iron hairlines (two columns on desktop), then the bio in Archivo (lede size, 36rem cap) with the "Leer biografía completa" steel text toggle. Phones: the touchmark sits beside the role and name, then everything stacks.
- **The roll:** each group opens with a rule row: mono "02 · Artistas" on the left and the count "04" on the right, steel, on an anvil rule (a label on the list's own rule, not above the section heading). Member rows under it, rule-separated: mono index · touchmark · name (stencil, `clamp(1.6rem,3vw,2.35rem)`, width 80) with the full name on file under it in mono · role in Archivo steel on the right (wraps under the name on phones) · a 44px steel plus that turns to a cross when open. Hover: the row fills to forge-2 and the touchmark heats. Open: the name goes white heat, the touchmark stays hot, and the bio opens beneath, aligned to the name column (68ch, paragraphs spaced), with the link as a steel text action with an ember arrow.
- **Motion:** each group's rows `.drop` in on scroll (existing view timeline). The touchmarks are **struck** as the row enters: they scale from 1.35 to 1 with a small overshoot and the border flashes from glow to anvil (a view timeline on transform and opacity; the colour change runs on a pseudo-element's opacity). Opening a row: `grid-template-rows: 0fr → 1fr`, 0.45s hammer ease, with the bio fading in after 80ms. The plus rotates 45°. Under reduced motion: no strike, no drop, instant open.
- **States:** empty (no members) returns `null`, like Support. A member without a bio uses the cold "muy pronto" row. There's no async state, so no preview switch is needed.

## Security, privacy and money
- No inputs, no env vars, no storage, no third parties. Juan's birth date and city come from the team (the user) to publish. Nothing to add to `data/legal.ts`.

## Cost impact
- None. The assistant prompt grows by about 400 tokens per chat call (Juan's bio and the team list), a negligible increase in OpenAI cost.

## Vault updates
- `docs/Features/Team.md` (new, from the template), linked from `docs/Home.md` as section 17.
- `docs/Decisions/Team members reference artists and streamers.md` (the single-source decision).
- `docs/Daily/2026-11-29.md` log.
- `docs/Project/Roadmap.md`: tick the section; add "Add co-founders and the rest of the team" under content to replace.
- `docs/Project/Open questions.md`: Daniel Colorado's bio; who the co-founders are; streamers on the team (yes/no).
- `DESIGN.md`: "Team Roll" component, `.touchmark` class.

## Acceptance criteria
- [ ] The section is the last one before the footer, in both languages.
- [ ] Juan's plate shows role, name, "Conocido como Forest", facts and a bio that opens fully.
- [ ] All nine people show, grouped in the five areas, with roles and bios that match the roster and streamers sections.
- [ ] Daniel's row shows "Biografía muy pronto" and doesn't open.
- [ ] One row open at a time, keyboard operable, visible focus.
- [ ] Reduced motion: no strike or drop; rows open instantly.
- [ ] 390px: no horizontal scroll; 44px targets.
- [ ] The assistant can answer "¿Quién es el CEO de Forest?".

## Checks
- [ ] `npx tsc --noEmit`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Click-through: phone and desktop, ES and EN, reduced motion
- [ ] Impeccable detector output
- [ ] `python3 .claude/skills/obsidian-gardener/scripts/check_vault.py docs`

## Manual test steps
1. Run `npm run dev` and open `http://localhost:3000/#equipo`.
2. Check the founder plate, then click "Leer biografía completa".
3. Open an artist row, then another: the first closes. Tab to a row and press Enter.
4. Switch to EN: names stay; roles, groups and bios switch.
5. Resize to 390px and repeat; turn on reduced motion (System Settings → Accessibility → Display → Reduce motion) and reload.
6. Click "Equipo" in the footer.
