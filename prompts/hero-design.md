# Hero design: the default first screen

**Use it every time a new song, video or event takes the first screen.** It swaps the content and keeps the design. The design is the "Feliz Navidad" hero that went live on 2026-12-19, which Daniel approved as the default.

## Fill this in for each hero

```
Type:        song | event
Title:       [as the cover or poster prints it]
Artist:      [name as the site spells it] (event: date, time and place)
Main link:   [YouTube link | channel or ticket link]
Cover:       [file] (event: the poster)
Video:       [file to cut the loop from]
Poll:        yes | no
Ends:        [date, or "until I change it"]
```

If a line is missing, ask for it or leave that piece out. Never invent a date, a link, a name or a number.

## The picture

Look at these before touching anything. The result must look like the same hero with other content.

- Desktop, 1440×900: `prompts/hero-design/desktop.webp`
- Tablet, 768×1024: `prompts/hero-design/tablet.webp`
- Phone, 390×844: `prompts/hero-design/phone.webp`

**In words:** the artist fills the right side of the screen, moving in a silent video loop, warm and close, with nothing over their face. The left side falls into forge black. There, resting near the bottom, sit a square cover and the title in large stencil capitals beside it, the artist's name under the title, one hot orange button, one quiet steel button, and a single row of ten numbers to rate the song. Nothing else. On a phone the artist fills the top of the screen, fades into black, and the same pieces sit below their chin in the same order.

**The feeling:** the music first. A visitor knows who it is, what it's called and where to hear it in two seconds.

## What is on it, in this order

1. **Loop**: background, silent, about 8 seconds.
2. **Cover**: square, at the left.
3. **Title**: the only heading (`h1`).
4. **Artist**: one line under the title.
5. **Hot button**: one, the main link ("Ver en YouTube").
6. **Steel button**: "Forma parte de Forest Media Récords" (`hero.ctaJoin`, to `#demos`). It never leaves, in any hero.
7. **Poll line**: "Califícala del 1 al 10" and ten keys in one row.

**Never add:** a label above the title, "ya disponible", a description, a date on a song, play counts, badges, a Spotify button next to the YouTube one, a logo, social icons, a scroll arrow, a panel or glass box behind the copy, or a second hot button. If something new seems necessary, ask Daniel first.

## Exact design

Build it with `components/SongHero.tsx`. **Don't create a new hero component** and don't restyle this one for a single song. Colours, fonts and easings are the tokens in `app/globals.css`.

| Piece | Phone | From 640px |
| --- | --- | --- |
| Screen | `min-h-[100svh]`, copy at the bottom | same |
| Copy column | full width, 16px sides | up to 40rem wide, at the page's left margin (40px on desktop) |
| Cover | 33vw, between 7 and 8rem, 3px corners | `min(15rem, 30svh)` |
| Title | 2.75 to 3.5rem | 4 to 6.5rem, limited by width and height |
| Artist | 1.0625rem, iron at 90% | 1.25rem |
| Buttons | stacked, full width | side by side |
| Poll | ten keys in one row, 44px tall | same, as wide as the column |

- **Title:** Saira Stencil, width axis 70, line height 0.86, iron. Two lines at most. With three words or more, split them into two balanced lines. A long word steps the size down for the whole title; it never overflows, and it never gets a third line. The code now puts every word on its own line, which only works up to two words: fix that in `SongHero` the first time a longer title arrives.
- **Text colours:** iron on forge black. Orange belongs to the hot button and the poll's heat only. Don't take colours from the cover, whatever the season or the theme.
- **Darkness:** gradients only where the copy and the header sit. Upright: solid black at the bottom, clear by the middle. Sideways: solid black at the left edge, clear by two thirds across. The artist's side stays in its own colours, with no tint.
- **Phone and upright tablet:** the loop takes the top 72% of the screen and fades into the black.
- **Wide screens (over 1440px):** the loop starts at the page's left margin, so the artist keeps their distance from the title.
- **Room for the phone bar:** `.hero-gutter` already leaves it. Don't remove it.

## The video loop

This is what makes or breaks the hero, so take the time here.

- **Length and cuts:** 7 to 10 seconds, from two to four shots, cut where the video itself cuts, so the jump back to the start reads as one more cut. Any shots from the video, in any order.
- **Framing:** the artist stands **right of centre in every shot**, with their face between 50% and 85% of the width. If a shot puts them at the left, choose another one. Don't mirror it: tattoos and lettering would read backwards.
- **Choose clean shots:** no captions, lyrics, swearing, celebrity faces, watermarks or other brands.
- **First frame:** a strong one, dark at the left. It's also the still image shown while the video loads and to people with reduced motion.
- **Two cuts, always:** a wide one (16:9) and a tall one (2:3, 720×1080) for phones, reframed shot by shot so the face never leaves the crop.
- **Files:** no audio, 30 fps. For each cut, an AV1 WebM, an H.264 MP4 (`yuv420p`, `+faststart`) and a WebP poster of the first frame. About 1.5 MB at most per file. Names: `public/hero/hero-<slug>.*` and `hero-<slug>-tall.*`.
- **No video?** Use one strong photo of the artist framed the same way, in both shapes. Never a blurred cover, a gradient or an AI-made person.

## Motion

- On load, once: the cover and title rise 12px and fade in (0.52s, hammer ease), and the buttons follow 0.1s later. The poll fades in when it's ready.
- On scroll: the video pushes in slightly. On desktop the copy lifts and fades.
- With reduced motion: nothing moves, and the loop rests on its first frame.
- Nothing else. No parallax, letter-by-letter titles, spinning records or particles.

## When it's a song

1. Cut the loop and export the cover (square WebP, 800px) to `public/releases/<slug>-cover.webp`.
2. Add the release at the top of `data/releases.ts` with `minimal: true`, `poll: true`, `videoUrl` and `heroVideo` (with `tall`). Alt text in Spanish and English.
3. Set `heroRelease` to its slug. The poll opens for that song and closes for the last one.
4. Strip the playlist part from a YouTube link (`&list=…&start_radio=1`).

## When it's an event

Same picture, same places. `EventHero` in `components/SongHero.tsx` does it (first used for the "Clase Sport" listening party, 2026-12-21):

| Place | Event |
| --- | --- |
| Background | `heroVideo` (a loop, as above) or `heroPhoto` (a still photo of the artist in the same two cuts) on the event. **Flyer first** (`posterLead: true`, used for "Clase Sport"): no photo; the whole flyer takes the artist's place and a glow made from the flyer sits behind it |
| Cover | the poster (`image` + `poster`), whole, as tall as the cover; it opens full size when tapped. With `posterLead` there is no small cover: the flyer is the picture, as tall as the screen allows (on phones, all the room above the buttons; from 1024px, at the right under the header) |
| Title | the event's name, or the record's when the event is about one. With `posterLead` it is read aloud but hidden below 1024px, and the tagline too: the flyer already prints them |
| Lines under it | `tagline` (what it is and who), then "Mañana · 8:00 PM · place" (today: "Hoy") |
| Hot button | the event's `url` ("Ver en Kick" for streams); without one, "Agregar al calendario" |
| Steel button | "Forma parte de Forest Media Récords", as always |
| Answer line | before: the RSVP (`rsvp: true`: "¿Vas a estar con nosotros?", "Ahí estaré" / "Esta vez no", and how long is left). During: "Ya empezó". It leaves the hero at its `end` (start + 2 h without one) |

Add it in `data/events.ts` with `main: true` and the fields above. The older takeovers stay for events without a background.

## When it's a greeting from the label

`GreetingHero` in `components/SongHero.tsx`, with its texts, picture, link and end date in `data/greeting.ts` (first used for Christmas 2026). It is the flyer-first version with a sentence as the title: smaller than a song title, wrapped in balanced lines and visible at every size, one short message under it, one link, and no answer line. It sits below a main event and above the release, which returns by itself after `until`.

## Check before showing it

Compare your screenshots side by side with the three in `prompts/hero-design/`.

- [ ] Same places, sizes and order. Someone who knows the last hero recognises this one at once.
- [ ] Checked at 390×844, 375×667, 768×1024, 1024×768, 1280×720, 1440×900 and 1920×1080. Everything fits the first screen, with no sideways scroll.
- [ ] The face is whole and uncovered in **every shot** at every size. At 1024×768 the current hero cuts it off in one shot: don't copy that.
- [ ] The title reads clearly over the brightest shot, not only the first frame.
- [ ] The loop plays on phones, and its restart doesn't show.
- [ ] The phone bar, the cookie notice and the header don't cover the poll.
- [ ] Spanish and English, reduced motion, and the answer line's states: the poll (`open`, `sending`, `voted`, `already`, `error`, `limit`) or the RSVP (`/preview/clase-sport?rsvp=open|sending|yes|no|already|error|limit` for the first one).
- [ ] The main link opens the right video or channel.
- [ ] `npx tsc --noEmit`, `npx eslint app components data lib` and `npm run build` pass.

Then update `docs/Features/Hero.md` and the daily note, show Daniel the screenshots, and ask before merging or pushing: a push to `main` publishes the site.
