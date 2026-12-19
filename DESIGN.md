---
name: Forest Media Récords
description: A forge floor for artists in Medellín; every artist a workpiece, every event a heat.
colors:
  forge: "#0b0b0d"
  forge-2: "#131316"
  forge-3: "#1b1c20"
  anvil: "#2a2d31"
  steel: "#9a9ea5"
  iron: "#ece6da"
  cherry: "#c21e0e"
  ember: "#ff5a11"
  glow: "#ffa62b"
  white-heat: "#fff3c4"
  scale: "#070707"
typography:
  display:
    fontFamily: "Saira Stencil, Arial Narrow, sans-serif"
    fontSize: "clamp(3.25rem, 13vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 70"
  headline:
    fontFamily: "Saira Stencil, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 74"
  title:
    fontFamily: "Saira Stencil, Arial Narrow, sans-serif"
    fontSize: "clamp(1.6rem, 3vw, 2.35rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 80"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  readout:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.7rem"
    fontWeight: 400
    letterSpacing: "0.08em"
    fontFeature: "'tnum', 'zero'"
    fontVariation: "'wdth' 87.5"
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    letterSpacing: "0.16em"
    fontVariation: "'wdth' 87.5"
  button:
    fontFamily: "Saira Stencil, Arial Narrow, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 88"
rounded:
  tag: "2px"
  plate: "3px"
  gauge: "9999px"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "40px"
  section: "96px"
  section-lg: "128px"
  container: "1440px"
components:
  button-hot:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.scale}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "0 24px"
    height: "52px"
  button-hot-hover:
    backgroundColor: "{colors.glow}"
    textColor: "{colors.scale}"
  button-steel:
    backgroundColor: "{colors.forge-2}"
    textColor: "{colors.iron}"
    typography: "{typography.button}"
    rounded: "{rounded.plate}"
    padding: "0 24px"
    height: "52px"
  button-steel-hover:
    backgroundColor: "{colors.forge-3}"
    textColor: "{colors.white-heat}"
  plate:
    backgroundColor: "{colors.forge-2}"
    textColor: "{colors.iron}"
    rounded: "{rounded.plate}"
    padding: "20px"
  input:
    backgroundColor: "{colors.forge}"
    textColor: "{colors.iron}"
    rounded: "{rounded.plate}"
    padding: "0 16px"
    height: "48px"
  input-focus:
    backgroundColor: "{colors.forge-2}"
  tag-sample:
    textColor: "{colors.steel}"
    typography: "{typography.readout}"
    rounded: "{rounded.tag}"
    padding: "2px 6px"
---

# Design System: Forest Media Récords

## Overview

**Creative North Star: "The Forge Floor"**

The interface is a blacksmith's floor at night: forge-black ground, anvil-gray steel plates, mm-ruled measurement marks, and a single heat ramp (black to cherry to orange to white heat) that is never decoration, always state. Anything glowing is either happening now, coming soon, or being worked. Anything cold is finished or past. Artists are workpieces on the floor, events are heats on the schedule, and the visitor reads temperature before reading text.

Density is workshop-dense rather than editorial-airy: big stenciled headlines stamped onto the floor, tabular mono readouts beside them, hairline anvil rules separating everything. The layout is a 12-column steel bench with generous section height, so each station (agenda, roster, Kick, process, demos) reads as its own heat. Motion is physical: headings drop like a hammer with a small overshoot, hero type cools from white heat to iron over the artist video loop.

Surfaces carry texture. A faint soot grain lies over the whole page, steel plates have fine brushed striations, and the hot button is flecked with mill scale. Flat, clean, untextured panels read as foreign to this world.

**Key Characteristics:**
- Dark only (`color-scheme: dark`); forge black is the floor, never a light theme.
- One heat ramp, used as a state scale (live, white, hot, warm, embers, cold).
- Heavy Saira Stencil caps whose width axis flexes; Martian Mono for every number and measurement; Archivo for reading.
- Hairline anvil rules and near-square 3px corners; steel plates with grain.
- Hammer-drop motion with a hard overshoot, never floaty eases.

## Colors

A cold steel neutral world lit by one incandescent ramp that encodes temperature, and therefore time.

### Primary
- **Working Ember** (ember): the bright orange of metal at working heat. Hot button base, active toggles, link text, focus-adjacent accents (hover underlines, active nav rule), icon tint inside steel buttons, selection background. The one color that says "act here".

### Secondary
- **Cherry Red** (cherry): the dull red of cooling metal. Left stop of the hot button gradient, completed steps in the forge process, form error borders, scrollbar thumb hover.
- **Forge Glow** (glow): orange-yellow. Right stop of hot gradients and hover state, the currently active process step, success status text.

### Tertiary
- **White Heat** (white-heat): the hottest stop, near-cream. Focus outlines (2px, 3px offset), hover text on steel buttons and nav links, the hero headline at full heat, the "live" heat state.

### Neutral
- **Forge Black** (forge): page ground, nav bar, input fields.
- **Raised Plate** (forge-2): steel plate panels, row hover, focused input fill.
- **Deep Plate** (forge-3): photo wells and the steel button hover fill.
- **Anvil Gray** (anvil): every rule, panel edge and divider; also the color of untouched step numerals and cold dates.
- **Cold Steel** (steel): secondary text, labels, units, captions.
- **Iron White** (iron): primary text, with opacity steps (80%, 75%, 70%) for body copy.
- **Mill Scale** (scale): text on hot surfaces, footer ground, selection text.

### Named Rules
**The Heat Is State Rule.** The ramp's colors mean temperature, and temperature means time-to-event or activity. Set them through the heat state (`live`, `white`, `hot`, `warm`, `embers`, `cold`), which exposes a hot stop and a cooler stop to children; never paint a ramp color on something just to make it pop. The intermediate stops (warm #e04a16 / #6a1709, embers #9c2410 / #3a0f08, cold #5b5f66 / anvil) exist only inside that ramp.

**The One Hot Button Rule.** A view carries one hot plate action per decision point; every other action is cold steel. Toggle groups (agenda filters) use hot for the selected option only.

## Typography

**Display Font:** Saira Stencil (with Arial Narrow fallback), variable width axis
**Body Font:** Archivo (with system-ui fallback), width axis tuned to about 92 for ledes
**Label/Mono Font:** Martian Mono (with ui-monospace), width 87.5

**Character:** Stamped stencil caps against a technical mono that reads like gauge markings; Archivo sits quietly between them for anything longer than a line.

### Hierarchy
- **Display** (800, clamp 3.25 to 6rem, line-height 0.88, width 70): the hero headline only. Color cools from white heat to iron once on load (`cool-in`, 2.8s).
- **Headline** (800, clamp from about 2.75rem up to 6rem, 0.88, width 66 to 74): section titles. Narrower widths (66 to 70) for short one-word titles at the larger sizes, 74 for longer two-word titles.
- **Title** (800, 1.5 to 2.35rem, 0.95, width 80): event titles, card titles, sub-headings; 84 for small section subheads and nav links.
- **Numerals** (800 stencil, 2.75 to 6rem, leading none, width 64 to 70): dates stamped into rows and step numbers, colored by heat.
- **Body** (400, 1rem, 1.55): running text. Ledes run 1.0625 to 1.125rem at relaxed leading, capped at 30 to 36rem.
- **Readout** (mono, uppercase, 0.08em tracking, tabular and slashed-zero): every date, time, countdown, unit, measurement and metadata line, 0.6 to 0.75rem. Large readout values (countdowns) drop tracking to normal.
- **Label / Stamp** (mono, 0.6875rem, 0.16em, uppercase, steel): labels stamped on panels and form fields.

### Named Rules
**The Stamp Sits On The Plate Rule.** Stamp labels live inside panels (panel headers, field labels, plate captions). They never sit above a section heading as a kicker or eyebrow.

**The Numbers Are Measured Rule.** Any figure (date, time, countdown, length, temperature, index like 001 or 02 / 05) is set in the mono readout with tabular numerals, never in Archivo.

**The Width Axis Moves Rule.** Stencil width is a live parameter, not a fixed style: it widens (74 to 92) on the active forge step.

## Layout

A 12-column grid inside a 1440px container, with gutters of 16px (mobile), 24px (from 640px) and 40px (from 1024px). Sections stack full-width, separated by a single anvil top rule, with vertical padding of 96px on mobile and 128px (up to 144px for the process) on large screens. Desktop splits are asymmetric: 5/7 or 7/5 for heading versus content, 4/8 with a sticky left column for roster and process. The hero is a full-viewport artist video loop (muted, looping, poster frame, pause control; held on the poster under reduced motion) with forge-black scrims from the left and bottom; the headline, lede and actions sit bottom-left, and the next main event's panel sits bottom-right, and a full-width heat line with the next secondary event closes the viewport. Lists are rule-separated rows (process, channels, roster stats); the agenda is the heat rod timeline, not card grids; the only card grid is the two-up Kick upcoming list. Artist photos run in a horizontal snap strip that bleeds off the right edge on desktop. Below 1024px everything collapses to one column; the nav collapses to a full-screen menu at the same point. Touch targets are at least 44px.

## Elevation & Depth

Depth comes from heat, not height. Surfaces are flat steel at rest, separated by hairline anvil borders and tonal plate steps (forge, forge-2, forge-3). Shadows are light emission: the hot button and heat bars cast a colored glow beneath them, and hero type carries a heat-scaled text glow. The one neutral shadow is a deep, soft drop under the hero's live heat panel, lifting it off the floor.

### Shadow Vocabulary
- **Hot plate** (`box-shadow: 0 1px 0 rgb(255 243 196 / 0.35) inset, 0 10px 30px -12px rgb(255 90 17 / 0.7)`): hot button at rest; hover brightens to `0 1px 0 rgb(255 243 196 / 0.6) inset, 0 14px 40px -10px rgb(255 166 43 / 0.75)`.
- **Heat bar glow** (`box-shadow: 0 3px 10px -3px color-mix(in oklab, var(--h) 70%, transparent)`): heat gauges; removed when cold.
- **Panel lift** (`box-shadow: 0 24px 60px -30px rgb(0 0 0 / 0.9)`): the hero live heat panel only.
- **Hot type** (text-shadow scaled by heat, up to 28px orange bloom): hero headline while hot.

### Named Rules
**The Only Glow Is Heat Rule.** A colored shadow appears only on something at heat. Cold elements cast nothing.

## Shapes

Near-square, machined edges: 3px on buttons, plates, inputs and photos; 2px on small sample tags. The one fully rounded form is the heat gauge (pill bars and the tiny legend dots), because it reads as a glowing rod. Borders are 1px anvil hairlines; steel buttons use a translucent iron 28% edge. Icons are custom 24px-grid strokes at 1.75 weight with square caps and mitered joins, inheriting current color.

## Components

### Buttons
Stamped, heavy and tactile; they press down 1px and shrink slightly on press.
- **Shape:** near-square (3px), minimum height 52px, 44px for compact toolbar and icon buttons.
- **Hot plate (primary):** mill-scale text on an ember plate with a cherry-to-ember-to-glow gradient and scale flecks; stencil caps 1.125rem, 0.08em tracking.
- **Hover / Focus:** hot gradient shifts toward ember-glow-white heat and the glow widens; focus is the global 2px white heat outline at 3px offset. Transitions use the hammer ease (0.25s color, 0.12s transform).
- **Cold steel (secondary):** iron text on translucent plate with a 28% iron edge; hover turns the edge ember, fill to deep plate, text to white heat. Icons inside steel buttons are tinted ember.
- **Disabled:** 45% opacity, no pointer events.

### Chips
- **Sample tag:** tiny mono readout in a 2px anvil-bordered box, steel text; marks placeholder data.
- **Language toggle:** joined mono segments with anvil borders; pressed segment fills ember with mill-scale text.

### Cards / Containers
- **Corner Style:** 3px.
- **Background:** raised plate with soot grain and fine vertical brushed striations.
- **Shadow Strategy:** flat; see Elevation (panel lift only for the hero live heat panel).
- **Border:** 1px anvil; internal headers and footers split by anvil rules.
- **Internal Padding:** 20px, up to 32px for the demo form.

### Inputs / Fields
- **Style:** forge-black fill, 1px anvil border, 3px corners, 48px minimum height, stamp label above.
- **Focus:** border turns ember and fill steps to raised plate.
- **Error:** cherry border with a lighter orange-red message line below; hint text is a small steel readout.

### Navigation
Fixed 64px forge-black bar with an anvil bottom rule. Logo (spinning vinyl on hover) plus stencil wordmark; links in stencil caps at width 84, iron 80%, with an ember hairline that wipes in from the left on hover. Right cluster: language toggle and a compact steel Kick button. Below 1024px a full-screen forge-black menu lists links in 3rem stencil separated by anvil rules.

### Heat Gauge (signature)
A pill bar filled with a gradient from near black through the heat state's cooler stop to its hot stop, with a matching glow. Width encodes proximity in agenda rows; it flickers in stepped brightness when live. It doubles as the legend swatch and status chip.

### Iron Photo (signature)
Artist photos are graded into the forge: grayscale with slight contrast lift, overlaid by a heat-ramp duotone in color blend mode. The ramp sweeps up as the photo scrolls into view; hover or focus releases the photo to full color with a 1.03 scale.

### Hero Heat Line (signature): secondary events
Shown at the bottom of the first screen in both hero modes (video hero and event takeover) whenever an upcoming `main: false` event exists; not rendered otherwise.
A 3px full-width rule along the bottom of the video hero, graded from cold steel on the left to the next secondary event's heat on the right (the `[data-heat]` ramp, with a small offset glow). It carries the "Próximo en agenda" strip on forge black at 90%: stamp label with state, stencil date, title, mono meta line, live countdown, sample tag and one ember text action. With no secondary event it shows the line alone.

### Artist Stage (roster)
One artist at a time (stage up to 74vh / 44rem), picked from a roster index: a tab row on an anvil rule, each tab a small portrait (colour when selected), a mono "01 · 05 fotos" line and the name in 1.6–2.25rem stencil, with a 3px cherry-to-glow heat rule under the selected tab; arrow keys move between tabs. The stage photos are graded into the forge with `.iron-photo` (grayscale plus the heat-ramp duotone glowing from below), cross-fading when a thumbnail is chosen. On desktop the photo frame covers only the open area left of the profile (reaching about 7rem under the glass with a feathered edge, focus 50% 22%) over the same photo, iron-graded and softened (26px blur, 1.1 scale), filling the whole stage as the background the black glass sits on, so the glass always blurs the picture itself while the sharp copy keeps its proportions and faces stay in frame. A "Pieza 001" chip sits top left. The profile sits on `.glass-side` (right column on desktop, a band overlapping the photo on mobile): role in glow mono with the "Biografía de ejemplo" tag, the stencil name with the Escuchar button beside it, the first bio paragraph and the "Leer biografía completa" toggle, a two-column fact grid (genre, city, with Forest since, next date in its heat colour, then a full-width links row of 44px steel icon squares, one platform mark each (Instagram, TikTok, X, Threads, Facebook, YouTube, Spotify, SoundCloud, drawn on the 24px grid at 1.75 stroke), whose edge and mark heat to ember on hover or focus, with "<artist> en <platform>" as the accessible name; artists have no Kick channel field) on iron hairlines, and the photo thumbnails at the bottom.

### Kick Showcase
The Kick section leads with the latest Kick edition (`data/kick.ts`). Its lead poster, enlarged, blurred 70px and darkened to 40%, is the section's static background glow, faded into forge black at both ends. The edition sits in the left column: stencil name with the edition number in ember, a mono meta line, a winner row (stamp label, ember stencil name) and a line-up row on iron hairlines (the winner in ember, names joined by ×), the motto in italic, and a hot "Ver en Kick" button. The posters sit on the right as untreated prints (`.kick-poster`: 3px radius, hairline ring, deep offset shadow), the lead tilted 1.5° in front and the line-up −3° behind; hover straightens one and lifts it. Below, upcoming streams and the channel sit on a translucent forge-black plate (no backdrop-filter). Posters are the one place real third-party artwork shows in full colour. Since 2026-12-06 the section is titled "Lo más reciente en Kick" / "Latest on Kick" (intro: "Esto es lo último que pasó en nuestros canales"); while the latest edition is Futuras Promesas 4, the Case Board below takes the place of this two-poster showcase as the section's lead (the showcase returns for the next edition added to `data/kick.ts`).

### Case Board ("Futuras Promesas 4")
A section right after the hero for the edition the team marks as the main event (`data/futurasPromesas.ts`). It takes the posters' own detective motif into the forge: the heading stacked in stencil with a giant edition numeral (1.9em) in the event's heat colour, a mono date line led by a hairline, then on the right the lede, a four-cell mono countdown between iron hairlines (seconds in heat, stamped in), one hot "Ver en Kick" and a steel calendar action. Below, a steel plate with a faint 2.5rem grid and an mm ruler along its top edge, stamped "Expediente FP4" with a mono count. The guest judge's print sits centre stage (6 columns, up to 30rem) with an ember rubber stamp ("Invitado especial", 3px border, −9°); competitors hang either side (3 columns, staggered down), tilted ±3.5–5°, each from a 14px cherry pin; the print rotates about its pin. Red string (cherry, 1.5px, soft drop) runs from each competitor's pin to the guest's as a sagging quadratic curve, measured from layout offsets so scroll transforms never move its ends. Motion: prints are pinned on as the board scrolls in (drop 3rem with a small rotation overshoot), then the strings draw themselves (`pathLength` dash), then the stamp is pressed (1.6 → 1 scale). Hovering a print (fine pointers only) straightens and lifts it 8px, tilts it toward the mouse (perspective rotate written to the element), adds a faint gloss, and heats its string to ember with a glow. Phones: the guest first, competitors two across, no strings. Off under reduced motion. Slots: the board holds a fixed number of slots; they alternate left and right of the guest and an odd one hangs under the guest's print (desktop sides span two grid rows, the second row `1fr`). Lower prints tie their string to a pin on the guest's near edge (at 58% of the print's height) so no string crosses the guest's face. An unannounced slot is a mystery print: blank steel plate with a 135° hatch, an outlined stencil "?" (steel stroke, heats to ember with a glow on hover), a dashed redaction bar, an ember "Muy pronto" stamp and a slow light sweep (5.5s, staggered, off under reduced motion); its red string hangs loose from the pin and swings 9° on hover. The hero takeover's fan places gallery prints at −1, 1, −0.55, 0.55 (later prints tuck in on top). Since 2026-12-06 it is no longer its own section: it is a block (h3 title at up to 6rem, anchor `#futuras-promesas` kept) leading "Lo más reciente en Kick", over that section's blurred-poster glow. After the event its header carries the winner and two actions: hot "Ver la sesión completa" (the YouTube replay from `data/events.ts`) and steel "Ver en Kick".

### Tournament ("Mundial de Tiraderas"): the grand final
Since 2026-11-22 the section is the grand final only (`grandFinal` in `data/tiraderas.ts`), placed right after "Lo nuevo". Heading "Gran final" in headline stencil (width 64) with the mono caption led by a hairline, the lede on the right. Then the face-off: two corners (4:5 prints on phones, square on desktop, `.iron-photo`, a heat bar along the bottom), each with a "Finalista" stamp, the name in stencil up to 4.75rem, the Kick channel and who they beat in the semi-final; the right corner mirrors the left. Between them a glowing white-heat "VS" (up to 8.5rem) between two vertical heat rods, with the date in heat stencil and a mono time/place line (desktop); on phones the VS sits on the seam between the prints and the date moves into the plate below. On scroll the corners close in from the sides and the VS is struck (1.8 → 1 scale), view timelines only. Under the fight one steel plate with a top heat line: a four-cell mono countdown (seconds in heat, ticking), one hot "Ver la final en Kick" and a steel calendar action; it becomes "En vivo ahora" while live and the champion (crown) after. Last, a rule-separated band: judges (square prints), prize (glow mono), road to the final (semi-final result and the recordings). The champion comes from `bracket.champion` or the admin pick (`?admin`), and stamps "Campeón" across the winner's print. Visibility elsewhere: the nav puts Tiraderas right after Lanzamientos at every desktop width with a flickering ember light, and the hero's "Próximo en agenda" strip shows the final (an event's `section` adds a "Ver detalles ↓" link).

### Trending Mosaic ("En tendencia")
The latest productions, ranked hottest first (`data/trending.ts`). Title "En tendencia" in headline stencil with the caption "En Forest Media Récords" as an iron mono readout led by a 2.5rem hairline (a caption below the heading, never an eyebrow above it). On desktop a 12-column mosaic: the lead piece takes a tall 7-column slot over two rows, two pieces stack beside it, the rest run three across; below 1024px the same cards become a snap strip. Each card is media-first: a 4–8 s muted WebM loop or a still under `.iron-photo`, kind and sample chips on the picture, details on a lean `.glass-field` band over a pre-blurred copy of the still or poster (sized to the card with `100cqh`, feathered over 1.5rem) so the picture keeps most of the card: heat line, numeral and title with the action as a 44px steel icon button in the same row, then a single mono meta line (truncated on the smaller cards). Only the lead card on desktop carries a labelled button ("Ver en Kick", "Ver avance"). The grade here is lighter than elsewhere (grayscale 85%, duotone at 60%) so the media reads at rest. Rank is temperature: the stencil numeral 01, 02… takes the heat colour (white, hot, hot, warm, warm, embers). Videos play on mouse hover, while centred in view on touch screens, or from the steel "Ver avance" toggle; never on hover under reduced motion. While a clip plays, the card releases to true colour and its 3px heat line fills with playback progress (transform only). Since 2026-12-06 it holds the 10 newest items (no photo strip under it); the rows after the lead three read 2 · 3 · 2 so no card stands alone (`span()` in `components/Trending.tsx`).


### Streamer Channels ("Nuestros streamers")
A sibling of the Artist Stage, built as a broadcast split screen instead of a tabbed stage (`data/streamers.ts`). On desktop the channels sit side by side in one 50rem band; the open channel grows to about 2.6× (flex-grow, hammer ease, 0.7s) and the others shrink to narrow panels showing the Kick nickname running up the edge in stencil and the full name in mono. Hovering (mouse) or activating a closed panel opens it and moves focus to its name. The open channel shows its photo in true colour ("on air"); closed ones sit in cold grayscale iron (no duotone), warming slightly on hover. Each panel carries a "CH 01" broadcast chip and a "Foto de ejemplo" tag while the photo is a stand-in. On desktop the open channel shows its portrait at true size in a frame on the right (up to 30rem, feathered on its left edge) over a blurred wash of itself, and the details take a single left column whose glass fades out toward the portrait (`.glass-fade-right`); the photo is never blown up past its resolution. Details sit on `.glass-field` over a pre-blurred copy of the photo: role in glow mono with a sample tag, the Kick nickname as the stencil name, a short heat bar coloured by the next stream, the bio, a hot "Ver canal" button beside the underlined handle (the first bio paragraph shows; the rest open with "Leer biografía completa" and the details scroll inside the panel if they outgrow it), then a readout list (full name, content chips, schedule, next stream in its heat colour) and an "En su canal" highlight with a small poster (hidden between 1024 and 1280px). Below 1024px every channel is open and stacked.

### Record Crate ("La joya oculta de esta semana")
The second section (`data/joyaOculta.ts`), hidden while there is no song: **one** lesser-known song a week, from Lentino, RS el Italiano or Leykan. Headline stencil title (two lines, width 68) with the week as a mono readout led by a hairline ("Semana del 10 al 16 de diciembre"; a week runs Thursday to Wednesday), then the release rhythm in title stencil ("Cada jueves, una joya nueva", width 80) over a mono countdown to the next Thursday: a heat bar, "Próxima joya · jueves 10 de diciembre" and a chip in the heat colour ("en 3 días", "mañana"). Its heat is the countdown's: hot, white hot from three days out, live on Thursday, when it reads "Hoy sale la joya de la semana" and the bar flickers. The intro is on the right. Below, 5/7 on desktop (stacked on phones): on the left the stage, the week's square sleeve (`min(72vw, 22rem)`) pulled up out of a steel crate. The crate's front wall (`.joya-lip`) is a grained steel plate over the sleeve's foot (30% of its height), with an anvil top rule, a faint lit edge and "Forest Media Récords" stencilled across it in anvil (width 90, 0.3em tracking). The record (the Sleeve Bands vinyl, label = cover) stands 30% out of the sleeve's top, and an ember crate divider (`.joya-tab`, mono artist name, glow text) sticks up from the sleeve's corner. Covers show in true colour (third-party artwork); a song without one prints its title on a grained steel sleeve with a heat rod. On the right: artist in glow mono with year, explicit and sample tags, the title in stencil up to 5.5rem (width 68), the team's note in Archivo, a 3px anvil rail that fills with heat while the clip plays, then a steel "Escuchar fragmento" (pause plus equalizer while playing), the one hot "Escuchar en Spotify" (when a song isn't on Spotify, the one hot button is "Ver en YouTube" and the YouTube square disappears) and a steel YouTube square. While playing, the record turns at 33⅓ rpm and the sleeve casts an ember glow (the only glow: heat is state). Clips are our own ~30 s MP3s through one page-wide player (`lib/usePreviewPlayer.ts`, shared with "Lo más escuchado"), so only one song sounds at a time; a failed clip leaves a steel line pointing to Spotify. Motion: as the section scrolls in, the sleeve is pulled up from inside the crate (from 55% down, a small overshoot, view timeline; the stage clips what is still inside), then the record slides up out of it. Reduced motion: everything rests in its pulled-out position with no spin. The song only appears from 00:00 (Medellín) on its release Thursday (`joyaLive`); before that the section is not rendered at all. Preview at `/preview/joya-oculta` (`?joya=playing|error`, `?cover=none`, `?clip=none`).

### Song Poll ("¿Qué te pareció «…»?")
"Marcador" (chosen 2026-12-07 from three directions: a ruler/histogram, a stamped verdict, and this). Under the song of the week's actions, on an iron hairline (max 36rem). Three type steps per view, nothing else: the question in title stencil (up to 1.9rem, width 80); the controls or the score; one small mono line. Voting: a score from 1 to 10 inside three band plates (`.plate`, anvil edge), each headed by a heat dot and its name in stencil (1rem, width 76): "No me llega" 1–3 cold, "Buena" 4–7 warm, "Palo" 8–10 white hot. The keys (`.poll-key`) are stencil numerals (1.5rem, width 70) on forge-black squares, 48px tall; on hover they take their plate's heat edge and a 12% fill, press in to 0.96 on tap, and the chosen key keeps its heat while it sends (the rest dim to 40%). Plates sit 3 · 4 · 3 in one row from 640px; on phones each band is a row (name left, keys right). Results: the average stamped as a stencil numeral (up to 4.5rem, width 64, one decimal) in its band's heat with a mono "/10"; beside it, past an anvil rule, the verdict in Archivo with the band word in stencil and heat ("El 63% dice que es PALO"; a tie goes to the higher band) and one mono line ("46 votos · Tu voto: 9 · Gracias por votar."). Below, the same three plates hold their share in large mono; the leading plate is lit (heat edge, heat number, a low heat glow) and the others go iron 60%. Results rise in (`.poll-in`, 6px and fade, 0.45s hammer, plates staggered 50ms; fade only under reduced motion). Results are never shown before voting. Errors and the network limit are a steel mono line. Hidden until the store is configured. The poll has its own link: `forestmediarecords.com/votar` (a temporary redirect to `/#votar`, the `id="votar"` wrapper in the song section); when the poll appears it scrolls itself into place once, unless the visitor has already started scrolling.

### Story Share ("Compartir en historia")
In the song of the week's action row, after YouTube: a steel button with the ember Instagram mark. One tap opens the phone's share menu with the story image (it was loaded while the button was on screen); the visitor picks Instagram → Historia. No link is copied or asked for: a website can't attach links to stories. Only when the image isn't ready yet, or the browser can't share files, does a panel open under the row (no modal): a steel `.plate` (max 36rem) with an anvil line on top, the stencil heading "Súbela a tu historia" (width 80) and, on an iron hairline, either "Toca «Compartir imagen» y elige Instagram → Historia" with the panel's one hot button ("Preparando la imagen…", disabled until ready), or the image itself (112 px, press and hold to save) with a steel "Descargar imagen"; an error leaves a steel line and "Reintentar". The panel wipes in from the top (off under reduced motion). The story image (1080×1920, `/joya/story/es|en`, made at build time with `next/og`) is the forge in one frame: forge black with a low ember radial glow, the logo and site in mono, "La joya de la semana" in stencil (width 70) with "en FMR" in glow and a heat bar, the week in mono, the sleeve (540 px, ember hairline, ember drop) with its record standing out of the top as concentric rings and the ember divider tab, the title in 150px stencil, the artist in glow mono and "Escúchala en Spotify"; key content inside Instagram's safe area. The image itself is headed by the poll's question since 2026-12-07 (team): "¿Ya calificaste la / canción de la semana" in two set lines of stencil (112px on the 1080 canvas), "en FMR?" in glow with its heat bar, and the date line "La joya · Semana del …".

### Top Charts ("Lo más escuchado")
Since 2026-12-06 (compacted from the full-width Sleeve Bands): each artist's top 3 (`data/topSongs.ts`) as a chart in its own anvil-bordered plate, two side by side from 1024px, stacked on phones, each lit by its number one's cover (blown up, blurred 70px, 32% brightness). The chart opens with the artist's name in stencil (up to 3.75rem, width 64) and a mono "Más de <artist>" Spotify link on an iron hairline. Number one: the sleeve (up to 13rem, 3px) with its grooved record (label = the cover, fixed conic sheen) peeking out of the right side, then "N.º 1" in mono with a heat bar, the title in stencil up to 3.25rem, plays in a heat-coloured mono readout, and the one hot "Escuchar en Spotify" (when a song isn't on Spotify, the one hot button is "Ver en YouTube" and the YouTube square disappears) with steel preview and YouTube. Numbers two and three are rows on iron hairlines: the stencil numeral in its heat colour, a 56px cover (a dashed empty square when the song is unknown), the title in stencil (truncated), plays, and 44px steel icon actions. The sleeve leans toward the mouse and lifts on hover while the record slides further out; a playing preview turns it at 33⅓ rpm with an equalizer chip and a heat line tracking playback (one player for the page, `lib/usePreviewPlayer.ts`). The name ticker and the giant outlined numerals are gone.

### Listen Button (artist stage)
"Escuchar" sits beside the artist name in the profile: a 64px hot plate holding a mill-scale square with an ember play key, the stencil label over a mono "Spotify · YouTube" line, and four equalizer bars that rest low and dance on hover, focus or while open (still under reduced motion). It opens a small forge-black menu below it with one row per platform; a missing link reads "Muy pronto".

### Studio Booking (one plate)
Since 2026-12-06: one steel plate, 7/5 on desktop, stacked on phones. Left, "01 Servicio": the services are the price list and the first step at once: rows with an anvil edge (stencil name, the "Todo en uno" ember tag on the featured one, price in mono, glow on the chosen or featured, unit in steel); the chosen row turns ember-bordered with a 10% ember fill and shows its one-line description. Right, "02 Fecha y hora" (native dark date input, the 4-hour block stepper for rentals, three slot tiles) and "03 Tus datos" (name, email, WhatsApp; nothing optional), then on an iron hairline the estimated total in mono (glow when chosen), the one hot "Solicitar reserva", the "it's a request" line and the consent links. No separate rate card, no sticky summary, no artist-name or notes fields.

### Champion Takeover (Mundial de Tiraderas champion)
From 2026-12-10, once `bracket.champion` is set (soyjosema), until `grandFinal.championHeroUntil` (ended early on 2026-12-11; the code stays for a future champion). The champion's picture IS the hero: full screen on phones (forge-black scrim rising from the bottom), the right 58% on desktop (scrim from the left, so it fades into the forge), with a CSS heat bloom behind. Over it, bottom-left on phones and centred-left on desktop: the win stated in title stencil in the heat colour with a crown ("Ganó el Mundial de Tiraderas 2026"), his name struck huge (stencil up to 11rem, width 62, a faint heat glow), one mono line ("Final · le ganó a Coptero · jue 10 dic"), and the actions: "Ver su canal en Kick" (hot) and "Forma parte de Forest Media Récords". No poll, no road table (the team asked for a big picture that says he won).

### Final Takeover ("Cartelera", the grand final's hero)
Picked by the team 2026-12-10 from three image-free layouts (Cartelera, Reloj y voto, Una columna). While the Tiraderas grand final is the main event, the hero's only pictures are the two finalists' prints (added at the team's request the same evening); everything else is type on the forge ground with one CSS heat bloom. Centred: "Gran final" in the heat colour (stencil up to 4rem) and one mono line ("HOY · 21:00 · Kick"). Then "¿Quién ganará?" in title stencil (up to 2.5rem) with a small mono hint, and the face-off IS the poll: each finalist's graded print beside their name (above it on phones; mirrored on the right) and the names huge (stencil up to 6.5rem, width 62) in anvil-edged corners across a glowing "VS"; each corner is a ballot with an empty circle and "Votar" (`.poll-key`: heat edge on hover, presses in on tap). A mono line above reads "¿Quién gana? Toca a tu favorito · un voto"; after voting (or from the start, when voting closes) each corner shows its share in large mono (the leader in heat), one bar splits the votes, and the line becomes "N votos · Tu voto: X". Below, a centred four-cell clock (the live block once it starts), then the actions centred: "Ver en Kick" (the one hot button), "Agregar al calendario", "Forma parte de Forest Media Récords". Dropped from the generic takeover here: the flyer, the blurred photo, "Forest Media Récords presenta", "Próximo gran evento · Al rojo blanco", "Stream", "Empieza en", "Ver toda la agenda" and the secondary heat line. Once the champion is named (`bracket.champion`, 2026-12-10: soyjosema), the same hero crowns him: "¡Soyjosema es el campeón!" replaces the question, the date line reads "jue 10 dic · La final terminó", his corner keeps the heat edge and a "Campeón" stamp with a crown, the other corner drops to 45%, the predictions stay ("El 62% lo predijo · 50 votos" with the split bar), the clock and the calendar button go. It stays on the first screen until `grandFinal.championHeroUntil`. Other main events still use the generic takeover.

### Final Poll ("¿Quién gana la gran final?")
In the hero it is the face-off itself (see Final Takeover); in the Tiraderas section it's this plate; every copy reads one shared state (`lib/finalVote.ts`), so a vote shows everywhere at once. It says what it is: an "Encuesta" tag in the heat colour (live dot while open) with "Cierra a las 21:00", a one-line instruction under the question, and "Votar" with an empty ballot circle on each option (filled when chosen). In the Tiraderas section, between the face-off and the countdown plate: a steel `.plate` with a heat bar on top and the question in title stencil (up to 2.6rem, width 76). Two equal option buttons (`.poll-key`: anvil edge, the finalist's print as a thumbnail, their name in stencil, up to 2.75rem on desktop; side by side from phones up, the print above the name on a phone) take the section's heat on hover and when chosen. One tap votes; after it (or once voting has closed at the final's start) the options give way to the split: each finalist's share in large mono (the leader in the heat colour, the other iron 60%), their name under it, one bar split by share and a mono line ("45 votos · Tu voto: Coptero · Votación cerrada"). Results never show before voting. Hidden until the store is configured. Preview: `/preview/final-poll?state=open|sending|voted|already|closed|error|limit`.

### Missing Page ("Pista no encontrada", the 404)
`app/not-found.tsx` renders `components/NotFoundPage.tsx` inside the site's nav and footer (Next answers it 404 with noindex). The page's own idea: a record turning with its needle parked in the last groove, and the missing page is the track that isn't on it. The record is the `.record-face` vinyl (logo as the label) with the stationary `.record-sheen`, at 28rem max (74vw on phones, 86% of its column from 1024px), turning at 33⅓ rpm; the tonearm (`.nf-arm`: steel bar, headshell, pivot disc outside the record's top-right corner) rests at −43.5° on the groove just outside the label and drops once on load (1.1s hammer ease, from −6°). Both rest under reduced motion, the needle already down. Beside it (7 columns; stacked, record first, on phones): the headline "PISTA NO ENCONTRADA" in headline stencil (width 68, hammer drop), a cold-heat readout "Error 404 · /the/asked/path" (read on the client only, 42 characters at most), one Archivo line, the page's one hot button "Volver al inicio", and "Elige otra pista", a tracklist of rule-separated rows (mono number, stencil name at 1.35rem, ember arrow that slides 3px on hover) in the page's own order: Agenda, Artistas, Joya oculta (only while the week's song is live), Estudio, Demos. Cold is the state: nothing glows but the button.

### Support Ingot ("Apoya a Forest")
The support section (`data/support.ts`, hidden until the team fills it), between the process and the studio. It opens like every other section: the headline stencil title "Apoya a Forest" (width 74) on the left and the short pitch on the right, bottom-aligned. Then a 5/7 split: on the left a steel plate holding the label's vinyl logo whole (never cropped or graded, about 62% of the plate wide, a soft black drop shadow) over the three reasons as hairline rows (title-size stencil with one Archivo line each); the ways to give on the right. On phones the key plate comes first, right under the title, and the logo plate follows it. The Bre-B key leads on one steel plate with a cold heat line on top: a stamp row ("Desde Colombia" and a mono "Bre-B · sin comisiones"), then the key in its own well (forge black cut into the plate, anvil edge, an mm ruler along the foot: 8px hairlines with taller 40px marks). The key is Martian Mono at 700 with tabular, slashed-zero numerals, sized from its own length with container units so it fills the well on one line (up to 4rem, floor 1.125rem), breaking only after "@" or a dot (never at a hyphen). Under the well: the holder's name with a stamp label, the bank as a mono line, one Archivo line, the one hot "Copiar llave" at full column width, and the QR on a pale iron tile with a 12px quiet zone (behind a mono "Ver código QR" switch with an ember plus that turns to a cross on phones). Then three numbered steps as mono-indexed cells split by iron hairlines. The strike: copying flashes the plate from its foot, drops it 3px, runs the key white, white heat, glow, ember and rests it at an ember and iron mix with an ember glow (3.6s, slow curve), heats the well's edge and foot, throws thirteen 5px white-heat sparks up off the button (1.15s, falling as they die), turns the heat line white and inks an ember "Copiada" rubber stamp at −8° with no backing or shadow. Under the steps a proof row is always there: stencil "Cuéntanos que fuiste tú", one line inviting them onto the list, and a steel "Escribir por WhatsApp" (a prefilled, friendly message that shares the receipt and the name to show). The wording stays soft: the receipt is never demanded on the page. After the strike the same row drops in its next-step heading, "Ya tienes la llave": never a thank-you, because copying is not paying, and never a second WhatsApp button. Donors abroad get a rule-separated steel row ("Desde otro país", steel "Apoyar con PayPal"; it turns hot only when it is the sole way to give); the heat-lined thank-you plate appears only on PayPal's own confirmation, and a failed open uses the cherry alert. Then "Quienes más apoyan", an 8-column steel plate beside a 4-column studio print (`.iron-photo`, heat bar and mono caption): five ranked rows on iron hairlines, where rank is temperature as in "En tendencia" (stencil numeral and a 2px heat line under it in white, hot, hot, warm, warm), the name in stencil and the amount in mono only when its owner agreed; ranks six and beyond are one wrapped line under "También apoyan". Open spots are cold (steel numeral, mono "Lugar libre", slimmer rows); with nobody on the board, spot 01 carries the invitation itself in steel stencil ("El primer nombre puede ser el tuyo"). A closing line links the same WhatsApp message. Below, "A dónde va tu aporte" is a rule-separated inventory (stencil name, one line, cost in mono, a square "Por conseguir" or a check and steel "Conseguido"), stacked on phones; it has no totals, goals or progress bars. A steel fine-print line with the terms link closes the section. Reduced motion shows every state without movement. **Since 2026-12-06** the section opens on a scene: a muted loop of RS el Italiano singing at the mic in the studio (`data/support.ts` `scene`), full-bleed across the section's top (26–36rem), graded into the forge like `.iron-photo`, darker on the title's side and fading into the floor; "Apoya a Forest" (stencil up to 6.5rem) and the pitch sit in its dark corner, with "RS el Italiano en el estudio" as a mono caption led by a heat bar. Below, the three reasons as hairline rows (5 cols) and the key plate (7 cols). The vinyl logo plate and the side studio photo are gone; with nobody listed, "Quienes más apoyan" is a single line with the invitation and the WhatsApp link. The video plays only on screen and rests on its poster under reduced motion. The rest of this entry still describes the key plate and the board.

### Form States (demo and booking)
Sending: the hot button shows a stepped pulsing dot and "Enviando…". Error: a cherry-bordered alert at the top of the form (10% cherry fill, stencil title in light orange-red, body with the email fallback, no side stripe), fields keep their values and the action becomes "Reintentar". Success: the form is replaced by a steel plate with a full-width heat line on top (white heat state), a glow mono line, a stencil thank-you title, what happens next, and a steel action to start again; focus moves to it.

### Maker's Mark (footer credit)
Its own band at the end of the footer, between the main footer and the legal readout row, opened by an anvil rule with a short cherry-to-glow heat line at its left. A 64px stamp with the builder's initials in stencil (anvil border, steel letters), then a steel mono "Diseño y desarrollo" label, the name in stencil up to 2.1rem (width 80), the line "Desarrollador de software oficial de Forest Media Récords" in Archivo, and the role in mono at 55% iron. On the right (below on phones), 44px steel icon squares for Instagram, LinkedIn and email (`.social-link`). Hovering or focusing the band heats the stamp: ember border, glow letters, a small ember glow beneath. Data in `site.credits` (`data/site.ts`), copy in `footer.credit*`.

### Cookie Notice and Legal Pages
The cookie notice is a bottom steel plate (max 56rem, deep panel lift) with the copy, a privacy link and two actions: steel "Solo necesarias" and hot "Aceptar todas"; it rises in once after 0.8s. Legal pages use the Read layout: back link, stencil title, mono updated date with a "Borrador" tag, a sticky numbered contents list on desktop, and a 68ch column with numbered stencil headings and ember hairline bullets.

### Scroll Choreography
Scroll-driven, CSS view timelines only (compositor properties, off under reduced motion, absent where unsupported). Media blocks (trending cards on desktop, artist stage, streamer band, forms) are forged in: a top-down clip shutter with a 2rem hammer drop and small overshoot. Photos inside `.parallax` blocks drift ±4% against the scroll using `translate`, so hover scales keep working. The hero sinks away as it leaves: the video pushes in to 1.12 and the copy lifts and fades. The two Kick posters float at different speeds. Rows (forge steps, rate rows) keep the heading `.drop`. Sections that host timelines use `overflow: clip`, not `hidden`, so their children resolve to the page scroller.

### Follow Rows ("Síguenos")
The label's socials as full-width rule-separated rows after the demo form: index, a platform mark drawn on the icon grid (ember), the platform name stamped in stencil up to 5.5rem, the handle in mono, and "Seguir ↗" on the right. Hover or focus sweeps a cherry-to-glow hot plate in from the left (transform only) and turns the row's text to mill scale. Live profiles come first (Instagram, then the Kick channel); platforms without a link sit cold in steel at 40% with a "Muy pronto" tag and are not links.

### Team Tabs ("Nuestro equipo")
The page's closing section (`data/team.ts`), after the follow rows, with no photos. It opens like "Síguenos": headline stencil title (width 68) with a mono "09 personas · 05 áreas" caption led by a hairline, the intro on the right. Its signature is the **touchmark** (`.touchmark`): the person's initials in stencil (width 70) inside a square die, a 1px anvil edge, an inner bevel (a hairline inset 3px, 6px on the large die), grain, steel letters, 3px corners; cold at rest, hot (ember edge, glow letters, low ember glow) when selected, hovered or focused. The footer's maker's mark is the same object. Every person is one tab of the same size on a single rail (8rem on desktop, 7.5rem on phones): a 48px touchmark over the name in stencil (1.05–1.15rem, width 80, up to three lines), steel at rest and iron when hovered or chosen, with a 3px cherry-to-glow heat rule sliding in under the chosen tab (like the roster index). Area labels (stamp, 0.6rem) sit over each cluster of tabs, each followed by an anvil hairline, so the areas read as segments of one scale. The rail is a tablist (←/→, Home, End) that scroll-snaps sideways when it doesn't fit, fades at an edge only while there is more to scroll, and scrolls itself (never the page) to keep the chosen tab in view. Priority is order, not size: the founder is the first tab and selected on load; founders carry a small iron-bordered "Fundador" / "Cofundador" tag on the plate. Below, one steel plate (the tabpanel), 4/8 on desktop with a 30rem minimum height: on the left the large hot touchmark (8rem), the area and tag, the facts as a mono list on iron hairlines (born, hometown, raised in, based in, city, genres, areas: whatever is on file), and at the foot an "03 / 09" mono counter with two 44px steel arrow buttons (`.team-step`); on the right the role in glow mono, the name in stencil up to 4rem (width 74), the full name or "Conocido como" in steel mono, the full bio (68ch, Archivo) and an ember text link to the roster or the Kick channel. On phones the touchmark sits beside the area, the facts go two across under the name, and the counter closes the plate. A person without a bio shows a cold "Biografía muy pronto" tag. Motion: the rail's touchmarks are struck as it scrolls into view (scale 1.35 → 0.95 → 1, edge flashing glow; view timeline); choosing someone strikes the plate's touchmark (0.45s) and wipes the copy in from the top (clip-path, 0.5s hammer, the bio 60ms later). Under reduced motion nothing moves.

### Assistant (chat)
A floating assistant on every page (`components/chat/`). The launcher is a hot plate pinned bottom right (a mill-scale square with the chat mark, "Pregúntanos") that appears only after the first screen, so it never covers the main event or the secondary strip. It opens a steel plate panel (25rem × up to 40rem on desktop, full screen on phones) topped by a heat line: header (the vinyl logo, which spins while the assistant thinks; "Asistente Forest" in stencil; a flickering glow dot and "En línea · Respuestas con IA"; steel new-chat and close buttons), the log (assistant turns on the left on forge black with a glow "FOREST" stamp; the visitor's turns on the right on a warm ember-tinted plate with an ember hairline; mono times; a greeting and four suggested questions when empty; three stepped ember dots and "Pensando…" while thinking; a cherry alert with "Reintentar" on error), and the composer (a forge-black field framed in anvil that turns ember on focus, growing to four lines, Enter to send, a hot square send button that stays cold until there is text, and a mono "AI answers may contain mistakes" line). Preview states with `?chat=preview`, `?chat=thinking`, `?chat=error`.

### Heat Rod (agenda, signature)
The agenda is one bar of metal laid onto real time, the one section on the page that is not photo cards. On desktop a 8px rod runs the width of the bench from two days before the earliest heat to three days after the last; positions are true to time, so the gaps mean something. Its colour is the heat ramp mapped onto the agenda's own thresholds: cold anvil steel behind today, white heat at the "Hoy" needle (a white-heat hairline with a small diamond head and a mono "Hoy · 27 Oct" foot), then glow at +3 days, ember at +7, warm at +21, embers beyond, with an offset ember glow under the hot side only. A mm ruler hangs under it: day hairlines, taller Monday marks with mono dates, month stamps (day ticks drop past 100 days). Each event is a notch: a rotated 3px-cornered diamond on the rod (filled with its heat when chosen), a heat-graded stem, and a label above it (stencil day in its heat colour, mono month and time, the event's short name); the last three finished events stay on the rod, cold. Labels that would collide take an upper shelf; labels past 82% hang to the left of their stem. The notches are a tablist (arrows, Home, End); the chosen one grows. Under the rod, on an anvil rule, the chosen event opens out: the picture in its own shape (true colour when white hot, live or a poster; iron duotone otherwise), the stamp line (heat, type, main event), the title with the series name small above it, a mono meta line, the four-cell countdown, hot "Ver en Kick" with steel "Agregar al calendario", and a 04 / 06 counter with steel arrows. Type filters show only when the data holds more than one type, as mono tabs with an ember underline. Below 1024px the rod runs down the left edge as a spine of rows spaced by real time (each segment in its heat colour, a "Hoy" rule between past and coming), and the chosen row opens its details inline. Motion: the heat wipes out from the needle as the rod scrolls in and each notch drops in as the front passes it (scroll-driven); a newly chosen title and picture are struck in with a clip wipe. All off under reduced motion.

### Release Takeover: the label's song
When `heroRelease` in `data/releases.ts` names a release (and no main event is upcoming), it takes the first screen. Stripped down on 2026-12-11 at the team's request: the silent loop from the official video (`heroVideo`; plays on screen only, poster under reduced motion; without it the cover, darkened) fills the screen under a scrim that darkens only where the copy sits (from the bottom on phones; bottom and left on desktop, so the video's right side stays clear). Over it, bottom-left: "Out now" struck huge (stencil up to 9.5rem, width 62, the `win-name` strike-in; the song and artists ride along for screen readers), then one glass panel (forge at 55%, 12px blur, iron/15 hairline, 3px corners; glass because it sits on video) with the title in stencil and a mono artists line, and two actions: hot "Ver el video en YouTube" (`videoUrl`, else the channel) and steel "Escuchar en Spotify"; full-width stacked on phones, side by side from `sm`. Under the panel, the steel "Forma parte de Forest Media Récords". Nothing else: no cover sleeve or record, no stamp, no "presenta", no video countdown, no lede, no agenda link, no next-event strip. `components/VideoCountdown.tsx` stays in the repo for the next premiere. Priority: main event > release > welcome > winner > video.

### Song-first hero (`components/SongHero.tsx`, 2026-12-19)
When one song should lead, the first screen holds only its loop, cover, title, artist, one hot button (the video), a one-line poll and the join button. The copy stands at the left, the artist at the right of every shot; from 1440px the loop starts at the page margin so that distance holds. Phones get their own 2:3 cut in the top 72% of the screen, fading to forge under the copy. The poll's `line` variant (ten keys in a row) keeps its height in every state.

### FMR Club: type and its poster
An event with `customHero` in `data/events.ts` gets a first screen of its own instead of the standard takeover. FMR Club's (`components/ClubHero.tsx`, 2026-12-15): a flat ember plate (glow once the event starts) with the name in scale black, and a forge-black plate under it with the countdown in the event's heat colour. The event's poster stands at the right, whole, at nearly full screen height, crossing from the hot plate onto the black one; on phones it sits beside the date and the names. The name fills its column exactly: Saira Stencil's width axis is set per screen shape (50 on one line by default, 70 on laptops, 90 on phones held sideways, FMR at 125 over CLUB at 100 on tall desktops), and the size in `cqi` is 100 divided by the measured ink width. Below it: the lead in Archivo, the date, time and venue in stencil, and the six names. Digits are Martian Mono, up to 6.75rem, without cell borders; labels are sentence-case Archivo; the days cell goes in the last 24 hours. Actions: the address (a link to Google Maps), hot "Agregar al calendario" and steel "Forma parte de Forest Media Récords". Motion: the name rises out of its mask once (0.7s, hammer ease), the poster rises beside it (0.9s), the rest follows; on scroll the plate cools from ember to cherry on the `--hero` timeline (opacity only). Reduced motion: still. This is the only place where heat fills a whole ground. After the event, until `thanksUntil`, the same screen thanks the crowd: "Gracias a todos por venir" replaces the date, a one-line note and the 1-to-10 poll (the song poll's plates and keys) replace the clock and the address, and only the join button stays. The plate stays ember: it is a celebration, not a countdown.

### Event Takeover: main events
When a main event (`main: true`) is upcoming or live, it takes over the whole first screen and the video hero steps aside; with none, the video hero returns. The event's own picture, scaled up, blurred 70px and darkened, fills the background, with a soft glow in its heat colour low right. Desktop is a 5/7 split: the poster on the left, whole, in its own shape (`poster: { width, height }`, sized to the viewport height; plain photos keep the iron duotone at 4:5); on the right a small "Forest Media Récords presenta" line with the logo (the page's h1), the "Próximo gran evento" stamp with its heat state and sample tag, the title stamped huge (stencil, width 64, up to 7.25rem; a trailing "#3" takes the heat colour), a mono line with a heat-coloured "Hoy"/"Mañana" chip, date, time, place and type, then the countdown: four measured cells (días, horas, minutos, segundos) in mono up to 7rem between iron hairlines, seconds in the heat colour lifted toward white heat and stamped in on every tick, closed by a full-width heat bar. Live replaces the clock with a giant "EN VIVO" and a flickering dot, and the action becomes "Ver en vivo". Actions: hot "Ver en Kick" (streams), steel "Agregar al calendario" (.ics), a steel "Forma parte de Forest Media Récords" (the label's standing invitation, so it never disappears when an event takes over; it goes to the demo form), and a quiet "Ver toda la agenda" (plus "Ver line-up y jurado" when the event has its own section). An event with `gallery` fans its other posters out behind the lead (21% out, ±6°, 0.9 scale, darkened), opening once on load in 0.95s on the hammer ease; the lead then takes 68% of the column so the fan fits. On phones the poster shrinks (34svh) so the title and the whole countdown land on the first screen. The server renders with the build time as "now" so the takeover survives hydration, then the live clock takes over. An event with `posterLead` makes the poster the priority instead: about 70svh tall on phones (the countdown may fall below the fold) and full height on desktop.

## Do's and Don'ts

### Do:
- **Do** route every ramp color through a heat state so color always means temperature.
- **Do** set every number, date, unit and measurement in the Martian Mono readout with tabular numerals.
- **Do** separate content with 1px anvil rules and rule-separated rows before reaching for cards.
- **Do** keep corners at 3px (2px for tags) and reserve full rounding for heat gauges.
- **Do** use the hammer ease (`cubic-bezier(0.16, 1, 0.3, 1)`) and the drop reveal with its small overshoot; respect reduced motion.
- **Do** grade photography into the forge with the iron duotone, releasing color only on interaction.
- **Do** keep the soot grain and plate texture on surfaces.

### Don't:
- **Don't** put a stamp label, kicker or eyebrow above a section heading.
- **Don't** use more than one hot plate action per decision point.
- **Don't** introduce a light theme or a second accent hue outside the heat ramp.
- **Don't** cast colored glows from cold or inactive elements.
- **Don't** use soft floating eases or fade-up-from-below reveals; things drop like a hammer.
- **Don't** use rounded pill buttons or large radii on plates.
