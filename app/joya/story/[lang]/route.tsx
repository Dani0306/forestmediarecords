import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { artists } from "@/data/artists";
import { joyaOculta, weekLabel } from "@/data/joyaOculta";

/**
 * The song of the week as a 1080×1920 Instagram story, headed by the poll's question
 * ("¿Ya calificaste la canción de la semana en FMR?"),
 * made at build time from `data/joyaOculta.ts`, one per language: /joya/story/es and
 * /joya/story/en. Static (prerendered with generateStaticParams), so a new week's story
 * comes with the deploy that publishes the song and no function runs per request.
 *
 * Satori draws it: flexbox and a subset of CSS only (no grid, no blur, no CSS variables,
 * so the forge tokens are written out below), fonts as TTF from `assets/fonts/` (Latin
 * subsets, OFL). Key content stays inside Instagram's safe area: about 250 px clear at the
 * top and bottom, and a free band under the title for the visitor's link sticker.
 * With no song it answers 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

const W = 1080;
const H = 1920;

/** The forge tokens (app/globals.css @theme), written out: Satori has no CSS variables. */
const C = {
  forge: "#0b0b0d",
  forge3: "#1b1c20",
  anvil: "#2a2d31",
  steel: "#9a9ea5",
  iron: "#ece6da",
  cherry: "#c21e0e",
  ember: "#ff5a11",
  glow: "#ffa62b",
  scale: "#070707",
};

const COPY = {
  es: { ask: ["¿Ya calificaste la", "canción de la semana"], on: "en FMR?", gem: "La joya", listen: "Escúchala en {platform}" },
  en: { ask: ["Have you rated", "the song of the week"], on: "on FMR?", gem: "The gem", listen: "Listen on {platform}" },
};

const fontsDir = join(process.cwd(), "assets/fonts");
const [stencil, mono] = await Promise.all([
  readFile(join(fontsDir, "SairaStencil-ExtraBold-w70.ttf")),
  readFile(join(fontsDir, "MartianMono-Regular-w87.ttf")),
]);

/** An image file as a data URI (Satori can't read paths, and can't decode WebP: PNG or JPEG only). */
const dataUri = (buf: Buffer, mime: "image/png" | "image/jpeg") => `data:${mime};base64,${buf.toString("base64")}`;

/*
 * Fixed paths on purpose: a path built from data would make the build trace the whole
 * project (public/ included) into the server bundle. The weekly processing overwrites
 * assets/story/cover.jpg with a JPEG of the week's cover and records its `from` in
 * cover.json; if that doesn't match the data, the story prints the title instead.
 */
const root = process.cwd();
const [logoFile, coverFile, coverInfo] = await Promise.all([
  readFile(join(root, "assets/story/logo-120.png")),
  readFile(join(root, "assets/story/cover.jpg")).catch(() => null),
  readFile(join(root, "assets/story/cover.json"), "utf8")
    .then((t) => JSON.parse(t) as { from?: string })
    .catch(() => ({ from: undefined })),
]);

export async function GET(_req: Request, { params }: RouteContext<"/joya/story/[lang]">) {
  const { lang: raw } = await params;
  const lang = raw === "en" ? "en" : "es";
  const song = joyaOculta.song;
  if (!song) return new Response("Not found", { status: 404 });

  const t = COPY[lang];
  const artist = artists.find((a) => a.slug === song.artist)?.name ?? song.artist;
  const week = weekLabel(joyaOculta, lang);
  const logo = dataUri(logoFile, "image/png");
  const cover = coverFile && coverInfo.from === joyaOculta.from ? dataUri(coverFile, "image/jpeg") : null;

  const SLEEVE = 540;
  const RECORD = Math.round(SLEEVE * 0.9);
  const sleeveTop = 850;

  return new ImageResponse(
    (
      <div
        style={{
          width: W,
          height: H,
          display: "flex",
          position: "relative",
          backgroundColor: C.forge,
          backgroundImage:
            "radial-gradient(circle at 50% 52%, rgba(255,90,17,0.30) 0%, rgba(194,30,14,0.12) 30%, rgba(11,11,13,0) 58%)",
          color: C.iron,
          fontFamily: "Martian Mono",
        }}
      >
        {/* the masthead: logo and site, the title, "en FMR" with a heat bar, the week */}
        <div style={{ position: "absolute", top: 210, left: 84, right: 84, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={60} height={60} alt="" />
            <span style={{ fontSize: 22, letterSpacing: 4, color: C.steel }}>FORESTMEDIARECORDS.COM</span>
          </div>
          {/* the question, in two set lines so it never wraps on its own */}
          <div style={{ display: "flex", flexDirection: "column", marginTop: 34, fontFamily: "Saira Stencil", fontSize: 112, lineHeight: 0.96 }}>
            {t.ask.map((line) => (
              <span key={line}>{line.toUpperCase()}</span>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 16 }}>
            <span style={{ fontFamily: "Saira Stencil", fontSize: 84, lineHeight: 0.86, color: C.glow }}>
              {t.on.toUpperCase()}
            </span>
            <span
              style={{
                width: 132,
                height: 10,
                borderRadius: 999,
                backgroundImage: `linear-gradient(90deg, ${C.cherry}, ${C.ember}, ${C.glow})`,
              }}
            />
          </div>
          {week && (
            <span style={{ marginTop: 28, fontSize: 24, letterSpacing: 3, color: C.steel }}>
              {`${t.gem} · ${week}`.toUpperCase()}
            </span>
          )}
        </div>

        {/* the sleeve pulled out of the crate, its record standing out of the top */}
        <div
          style={{
            position: "absolute",
            top: sleeveTop,
            left: (W - SLEEVE) / 2,
            width: SLEEVE,
            height: SLEEVE,
            display: "flex",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: (SLEEVE - RECORD) / 2,
              top: -Math.round(RECORD * 0.3),
              width: RECORD,
              height: RECORD,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#121215",
              border: "1px solid rgba(236,230,218,0.10)",
              boxShadow: "0 30px 60px -28px rgba(0,0,0,0.95)",
            }}
          >
            {[0.92, 0.82, 0.72, 0.62, 0.52].map((r) => (
              <div
                key={r}
                style={{
                  position: "absolute",
                  width: RECORD * r,
                  height: RECORD * r,
                  borderRadius: 999,
                  border: "2px solid rgba(255,255,255,0.05)",
                }}
              />
            ))}
            <div
              style={{
                width: RECORD * 0.36,
                height: RECORD * 0.36,
                borderRadius: 999,
                overflow: "hidden",
                border: `5px solid ${C.scale}`,
                display: "flex",
                backgroundColor: C.ember,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {cover && <img src={cover} width={RECORD * 0.36} height={RECORD * 0.36} alt="" style={{ objectFit: "cover" }} />}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              borderRadius: 4,
              overflow: "hidden",
              backgroundColor: C.forge3,
              border: "1px solid rgba(255,90,17,0.35)",
              boxShadow: "0 40px 80px -30px rgba(255,90,17,0.55)",
            }}
          >
            {cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cover} width={SLEEVE} height={SLEEVE} alt="" style={{ objectFit: "cover" }} />
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  padding: 48,
                  fontFamily: "Saira Stencil",
                  fontSize: 88,
                  lineHeight: 0.86,
                }}
              >
                {song.title.toUpperCase()}
              </div>
            )}
          </div>
          {/* the crate divider with the artist's name */}
          <div
            style={{
              position: "absolute",
              top: -50,
              left: 22,
              height: 50,
              display: "flex",
              alignItems: "center",
              padding: "0 18px",
              backgroundColor: C.forge3,
              border: `2px solid ${C.ember}`,
              borderBottom: "none",
              borderRadius: "4px 4px 0 0",
              fontSize: 20,
              letterSpacing: 3,
              color: C.glow,
            }}
          >
            {artist.toUpperCase()}
          </div>
        </div>

        {/* the song, then the cue for the link sticker (the band under it stays free) */}
        <div
          style={{
            position: "absolute",
            top: sleeveTop + SLEEVE + 44,
            left: 84,
            right: 84,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", fontFamily: "Saira Stencil", fontSize: 150, lineHeight: 0.86, textAlign: "center" }}>
            {song.title.toUpperCase()}
          </div>
          <span style={{ marginTop: 18, fontSize: 30, letterSpacing: 5, color: C.glow }}>{artist.toUpperCase()}</span>
          {/* no Spotify or YouTube link yet: no "listen on" line */}
          {(song.spotify || song.youtube) && (
            <span style={{ marginTop: 34, fontSize: 22, letterSpacing: 4, color: C.steel }}>{t.listen.replace("{platform}", song.spotify ? "Spotify" : "YouTube").toUpperCase()}</span>
          )}
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: "Saira Stencil", data: stencil, weight: 800, style: "normal" },
        { name: "Martian Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
