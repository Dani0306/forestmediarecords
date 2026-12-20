---
type: feature
status: built
date: 2026-10-05
code: ""
tags:
  - feature
related:
  - "[[Placeholder content policy]]"
  - "[[Kick section led by Futuras Promesas]]"
---

# Kick section

> [!warning] Removed from the site on 2026-12-19 ([[Home led by two actions, no permanent Kick content]]). The code is in git history before that date.

**Code:** components/KickSection.tsx (removed), `data/kick.ts`

## What it does
Since 2026-11-04 the section leads with **Futuras Promesas #4** (7 Nov, 9:00 PM; Colmaill × Leykan; a "Jurado invitado" row with Lowkey; posters: the guest judge in front, Colmaill behind). See [[Futuras Promesas 4]]. The Tiraderas edition's line-up no longer lists Carlogato and Edisson.

"En vivo en Kick", led by the latest **Kick edition** from `data/kick.ts` (the first entry): since 2026-10-08 **Futuras Promesas #3** (7 Oct, 9:00 PM), winner **2BLE B** from Barranquilla, motto "El talento también es del Caribe". Its poster prints cities, not names, so the row shows **Ciudades: Medellín × Bogotá × Barranquilla** (winner's city in ember) until the competitors' names exist. Posters: `futuras-promesas/ft3-ganador.avif` (winner, front) and `futuras-promesas/ft3-poster.avif` (line-up, behind). Futuras Promesas #2 (Jhanky) stays in `editions` as the previous edition.
- Background: the lead poster blurred into a dark glow (static, cheap to scroll).
- Posters of the first versions (the Futuras Promesas #2 winner and line-up) pinned like prints; hover straightens one. Those #2 images were removed 2026-12-08: only the newest edition's posters are drawn.
- Bottom plate: upcoming streams (from `data/events.ts`, heat-coloured dates) and the channel **`leolugolive`** with "Ir al canal". Every "Ver en Kick" action links to `https://kick.com/leolugolive`.
- Channels: the supporting channel **`leolugolive`** first (logo), then the team's other Kick channels taken from `data/streamers.ts` (today **`trianiss`**, with his photo zoomed on the face). Artist channels were removed earlier.

## Winner links
Since 2026-11-08 the lead edition is **Futuras Promesas #4** (winner **Leykan**; his poster first, "Ganador" row, his name in ember in the line-up); see [[Futuras Promesas 4]].
The lead edition's winner name links to their Instagram when `winnerUrl` is set in `data/kick.ts` (Instagram mark beside it): 2BLE B → instagram.com/el2ble_b, Jhanky → instagram.com/jhanky.10 (2026-10-13).

## Open issues
- [x] `leolugolive` is LeoLugoLive (Leonardo Lugo), see [[Streamers]]
- [ ] Artist Kick channels, if any
- [ ] Names of the Futuras Promesas #3 competitors (only cities on the poster)
- [ ] Should Futuras Promesas also appear in the [[Agenda]]?

## Decisions
[[Placeholder content policy]], [[Kick section led by Futuras Promesas]]

- 2026-10-24: the lead edition is the Mundial de Tiraderas (`mundial-tiraderas` in `data/kick.ts`, stream screenshots stand in for a poster); no winner or motto until confirmed. Futuras Promesas #3 and #2 remain in the data.
- 2026-12-06: renamed "Lo más reciente en Kick" / "Latest on Kick" (team), with a new intro ("Esto es lo último que pasó en nuestros canales"). While the latest edition in `data/kick.ts` is Futuras Promesas 4, its case board ([[Futuras Promesas 4]]) leads the section instead of the two-poster showcase; a newer edition at the top of `editions` brings the showcase back. See [[The Kick section leads with the latest Kick event]].
- 2026-12-11 (team): the latest Kick event is now the **Mundial de Tiraderas 2026** (top of `editions`), so the section leads with the poster showcase again: soyjosema's photo ("Campeón") in front of the final's flyer, a new optional `summary` paragraph under the meta line, winner soyjosema with a Kick link (new `winnerKind: "kick"`, Broadcast mark instead of Instagram), the six names. The [[Futuras Promesas 4]] case board leaves the page (it shows only while FP4 leads). The chat assistant's Kick list now covers both series and the summary.
