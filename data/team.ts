import { artists } from "./artists";
import { site } from "./site";
import { streamers } from "./streamers";

/**
 * "Nuestro equipo": everyone on the Forest Media Récords team, the last section
 * of the page. Name, position and bio; no photos.
 *
 * How to edit:
 * - Someone who is already an artist or a streamer on the site: add
 *   `{ from: "artist", slug: "…" }` or `{ from: "streamer", slug: "…" }`.
 *   Their role and bio come from `data/artists.ts` / `data/streamers.ts`, so
 *   editing the bio there updates this section too.
 * - Anyone else (founders, co-founders, managers, staff): add a
 *   `{ from: "own", … }` entry with their own role and bio, in ES and EN.
 * - `group` puts the person in an area; areas show in the order of `TEAM_GROUPS`
 *   and an area with nobody in it is not shown.
 * - `lead: true` gives the person a full plate above the list (founders).
 * - `mark` is the two-letter monogram stamped beside the name.
 * - A person with no bio shows "Biografía muy pronto". Never write a bio for
 *   someone: ask the team for it.
 */

export const TEAM_GROUPS = ["direccion", "artistas", "produccion", "streaming", "desarrollo"] as const;
export type TeamGroup = (typeof TEAM_GROUPS)[number];

type Text = { es: string; en: string };
type Paragraphs = { es: string[]; en: string[] };

/** Extra facts, shown on lead plates only. */
export type TeamFacts = {
  born?: Text;
  origin?: string;
  raised?: string;
  areas?: { es: string[]; en: string[] };
};

type Common = {
  mark: string;
  group: TeamGroup;
  lead?: boolean;
};

type Entry =
  | (Common & {
      from: "own";
      key: string;
      name: string;
      /** Artistic or stage name, shown as "Conocido como …". */
      knownAs?: string;
      role: Text;
      bio?: Paragraphs;
      facts?: TeamFacts;
    })
  | (Common & {
      from: "artist" | "streamer";
      slug: string;
      /** The person's full name, as it appears in their bio. */
      fullName?: string;
    })
  | (Common & { from: "developer" });

const entries: Entry[] = [
  {
    from: "own",
    key: "juan-maldonado",
    name: "Juan Maldonado López",
    knownAs: "Forest",
    mark: "JM",
    group: "direccion",
    lead: true,
    role: { es: "Fundador y CEO", en: "Founder and CEO" },
    facts: {
      born: { es: "20 de abril de 2005", en: "20 April 2005" },
      origin: "Barranquilla, Colombia",
      raised: "Medellín",
      areas: {
        es: ["Dirección ejecutiva", "Marketing", "Desarrollo estratégico"],
        en: ["Executive leadership", "Marketing", "Strategic development"],
      },
    },
    bio: {
      es: [
        "Juan Maldonado López, nacido el 20 de abril de 2005 en Barranquilla, Colombia, y criado en Medellín, es un empresario, creativo y gestor de la industria musical conocido artísticamente como Forest.",
        "A lo largo de su trayectoria ha participado en diferentes procesos creativos dentro de la industria musical, desempeñándose como compositor y colaborador en proyectos de artistas a nivel nacional. Su visión artística y estratégica le ha permitido desarrollar una perspectiva integral del negocio musical, combinando creatividad, desarrollo de talento y estrategias de posicionamiento.",
        "Actualmente es fundador y CEO de Forest Media Récords, donde lidera la dirección ejecutiva, la dirección de marketing y el desarrollo estratégico de la compañía. Desde su posición, trabaja en la construcción de proyectos musicales, el fortalecimiento de marcas artísticas y la creación de oportunidades para nuevos talentos.",
        "Su propósito es consolidar una estructura empresarial dentro de la industria musical que conecte el talento, la creatividad y la estrategia, impulsando el crecimiento de artistas y contribuyendo al desarrollo de la escena musical colombiana.",
      ],
      en: [
        "Juan Maldonado López, born on 20 April 2005 in Barranquilla, Colombia, and raised in Medellín, is an entrepreneur, creative and music-industry manager known by the artist name Forest.",
        "Over his career he has taken part in different creative processes in the music industry, working as a songwriter and collaborator on projects by artists across Colombia. His artistic and strategic vision has given him a complete view of the music business, combining creativity, talent development and positioning strategy.",
        "Today he is the founder and CEO of Forest Media Récords, where he leads the company's executive direction, marketing and strategic development. From that role he builds musical projects, strengthens artist brands and creates opportunities for new talent.",
        "His aim is to build a business structure in the music industry that connects talent, creativity and strategy, driving the growth of artists and contributing to the development of the Colombian music scene.",
      ],
    },
  },
  { from: "artist", slug: "lentino", fullName: "Luis Lentino", mark: "LT", group: "artistas" },
  { from: "artist", slug: "renzo", fullName: "Renzo Scoppettone", mark: "RS", group: "artistas" },
  { from: "artist", slug: "leykan", fullName: "Juan Sebastian Gallego Perea", mark: "LK", group: "artistas" },
  { from: "artist", slug: "lowkey", fullName: "Ian Martínez", mark: "LW", group: "artistas" },
  { from: "artist", slug: "nikosan", fullName: "Nicolás Lozano", mark: "NK", group: "produccion" },
  { from: "streamer", slug: "leolugo", mark: "LL", group: "streaming" },
  { from: "streamer", slug: "trianiss", mark: "TR", group: "streaming" },
  { from: "developer", mark: site.credits.initials, group: "desarrollo" },
];

/** One shape for every member, whatever file their details come from. */
export type TeamMember = {
  key: string;
  mark: string;
  group: TeamGroup;
  lead: boolean;
  /** The public name: the big stencil line. */
  name: string;
  /** The full name under it, when it differs from the public name. */
  fullName?: string;
  knownAs?: string;
  role: Text;
  bio: Paragraphs | null;
  facts?: TeamFacts;
  /** Where to see more: the roster section or their channel. */
  link?: { kind: "roster" | "channel"; href: string };
};

function resolve(e: Entry): TeamMember | null {
  const base = { mark: e.mark, group: e.group, lead: Boolean(e.lead) };
  if (e.from === "own") {
    return { ...base, key: e.key, name: e.name, knownAs: e.knownAs, role: e.role, bio: e.bio ?? null, facts: e.facts };
  }
  if (e.from === "artist") {
    const a = artists.find((x) => x.slug === e.slug);
    if (!a) return null;
    const p = a.profile;
    const hidden = p.soon || p.sample;
    return {
      ...base,
      key: `artist-${a.slug}`,
      name: a.name,
      fullName: e.fullName,
      role: p.role,
      bio: hidden ? null : p.bio,
      link: { kind: "roster", href: "#artistas" },
    };
  }
  if (e.from === "streamer") {
    const s = streamers.find((x) => x.slug === e.slug);
    if (!s) return null;
    return {
      ...base,
      key: `streamer-${s.slug}`,
      name: s.handle,
      fullName: e.fullName ?? s.name,
      role: s.profile.role,
      bio: s.profile.sample ? null : s.profile.bio,
      link: { kind: "channel", href: s.url },
    };
  }
  const c = site.credits;
  const role = `${c.role} · ${c.unit}`;
  return { ...base, key: "developer", name: c.name, role: { es: role, en: role }, bio: null };
}

export function teamMembers(): TeamMember[] {
  return entries.map(resolve).filter((m): m is TeamMember => m !== null);
}

/** Members grouped by area, in `TEAM_GROUPS` order, skipping empty areas. */
export function teamGroups(members: TeamMember[]) {
  return TEAM_GROUPS.map((group) => ({ group, members: members.filter((m) => m.group === group) })).filter(
    (g) => g.members.length > 0,
  );
}
