import { artists } from "./artists";
import { site } from "./site";
import { streamers } from "./streamers";

/**
 * "Nuestro equipo": everyone on the Forest Media Récords team, the last section
 * of the page. Each person is a tab (monogram and name); the chosen one's role,
 * facts and bio fill the plate below. No photos.
 *
 * How to edit:
 * - Someone who is already an artist or a streamer on the site: add
 *   `{ from: "artist", slug: "…" }` or `{ from: "streamer", slug: "…" }`.
 *   Their role, facts and bio come from `data/artists.ts` / `data/streamers.ts`,
 *   so editing the bio there updates this section too. `role` here overrides the
 *   role only on the team list (e.g. a streamer who is also a co-founder).
 * - Anyone else (founders, managers, staff): add a `{ from: "own", … }` entry
 *   with their own role and bio, in ES and EN.
 * - Order: tabs follow this list; people of the same area should sit together.
 *   The first person is the one selected when the page loads.
 * - `group` is the area label above their tab (`TEAM_GROUPS`).
 * - `tag` adds a small "Fundador" / "Cofundador" tag.
 * - `mark` is the two-letter monogram.
 * - A person with no bio shows "Biografía muy pronto". Never write a bio for
 *   someone: ask the team for it.
 */

export const TEAM_GROUPS = ["direccion", "administracion", "artistas", "produccion", "streaming", "estrategia", "desarrollo"] as const;
export type TeamGroup = (typeof TEAM_GROUPS)[number];
export type TeamTag = "founder" | "cofounder";
export type TeamFactKey = "born" | "origin" | "raised" | "base" | "city" | "genres" | "areas" | "joined";

type Text = { es: string; en: string };
type Paragraphs = { es: string[]; en: string[] };

type Common = {
  mark: string;
  group: TeamGroup;
  tag?: TeamTag;
};

type Entry =
  | (Common & {
      from: "own";
      key: string;
      name: string;
      /** Artistic or stage name. */
      knownAs?: string;
      role: Text;
      bio?: Paragraphs;
      facts?: Partial<Record<TeamFactKey, Text>>;
    })
  | (Common & {
      from: "artist" | "streamer";
      slug: string;
      /** The person's full name, as it appears in their bio. */
      fullName?: string;
      /** Overrides their role on the team list only. */
      role?: Text;
    })
  | (Common & {
      /** The site's builder: name and initials come from `site.credits` (the footer credit). */
      from: "developer";
      role: Text;
      bio?: Paragraphs;
      facts?: Partial<Record<TeamFactKey, Text>>;
    });

const same = (v: string): Text => ({ es: v, en: v });

const entries: Entry[] = [
  {
    from: "own",
    key: "juan-maldonado",
    name: "Juan Maldonado López",
    knownAs: "Forest",
    mark: "JM",
    group: "direccion",
    tag: "founder",
    role: { es: "Fundador y CEO", en: "Founder and CEO" },
    facts: {
      born: { es: "20 de abril de 2005", en: "20 April 2005" },
      origin: same("Barranquilla, Colombia"),
      raised: same("Medellín"),
      areas: {
        es: "Dirección ejecutiva · Marketing · Desarrollo estratégico",
        en: "Executive leadership · Marketing · Strategic development",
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
  {
    from: "streamer",
    slug: "leolugo",
    mark: "LL",
    group: "direccion",
    tag: "cofounder",
    role: { es: "Cofundador y streamer", en: "Co-founder and streamer" },
  },
  {
    from: "own",
    key: "andrea-daza",
    name: "Andrea Daza Giraldo",
    mark: "AD",
    group: "administracion",
    role: {
      es: "Gerente de Administración y Asuntos Legales",
      en: "Administration and Legal Affairs Manager",
    },
    facts: {
      areas: {
        es: "Estructura legal y corporativa · Documentación · Calendario general · Seguimiento de proyectos",
        en: "Legal and corporate structure · Documentation · Company calendar · Project tracking",
      },
    },
    bio: {
      es: [
        "Andrea Daza Giraldo es administradora de empresas y Gerente de Administración y Asuntos Legales de Forest Media Récords. Organiza y mantiene la estructura legal, corporativa y administrativa de la compañía, apoya la definición y optimización de su estructura empresarial y sus procesos internos, gestiona y actualiza la documentación corporativa, legal y administrativa, y hace seguimiento a los asuntos legales relacionados con artistas, productores, streamers y colaboradores.",
        "También planifica y actualiza el calendario general de la compañía (lanzamientos, grabaciones, streams, reuniones, colaboraciones y eventos), elabora los cronogramas de producción y coordina las agendas con artistas, productores y colaboradores. Sigue cada proyecto desde su planificación hasta su ejecución, coordinando responsables, entregables y fechas de cumplimiento; monitorea su avance, identifica pendientes y detecta posibles retrasos, y articula la comunicación entre las partes involucradas para garantizar el cumplimiento de compromisos y objetivos.",
      ],
      en: [
        "Andrea Daza Giraldo is a business administrator and the Administration and Legal Affairs Manager at Forest Media Récords. She organises and maintains the company's legal, corporate and administrative structure, helps define and streamline its business structure and internal processes, manages and updates its corporate, legal and administrative documents, and follows up on legal matters involving artists, producers, streamers and collaborators.",
        "She also plans and updates the company's general calendar (releases, recording sessions, streams, meetings, collaborations and events), draws up production schedules and coordinates diaries with artists, producers and collaborators. She follows each project from planning to delivery, coordinating owners, deliverables and deadlines; she tracks progress, flags open items and spots possible delays, and keeps everyone involved talking to each other so commitments and goals are met.",
      ],
    },
  },
  { from: "artist", slug: "lentino", fullName: "Luis Lentino", mark: "LT", group: "artistas" },
  { from: "artist", slug: "renzo", fullName: "Renzo Scoppettone", mark: "RS", group: "artistas" },
  { from: "artist", slug: "leykan", fullName: "Juan Sebastian Gallego Perea", mark: "LK", group: "artistas" },
  { from: "artist", slug: "lowkey", fullName: "Ian Martínez", mark: "LW", group: "artistas" },
  { from: "artist", slug: "nikosan", fullName: "Nicolás Lozano", mark: "NK", group: "produccion" },
  { from: "streamer", slug: "trianiss", mark: "TR", group: "streaming" },
  {
    from: "own",
    key: "jose-chaverra",
    name: "Jose Manuel Chaverra",
    mark: "JC",
    group: "estrategia",
    role: { es: "Estrategia e investigación", en: "Strategy and research" },
    facts: {
      areas: {
        es: "Investigación de mercado · Tendencias · Estrategia creativa · Inteligencia artificial",
        en: "Market research · Trends · Creative strategy · Artificial intelligence",
      },
    },
    bio: {
      es: [
        "Jose Manuel Chaverra es estudiante de Psicología con conocimientos en administración de empresas, interesado en la investigación, la innovación y el desarrollo estratégico de proyectos dentro de la industria musical. Se caracteriza por tener una visión creativa y analítica, con interés en comprender el comportamiento de las audiencias, identificar oportunidades de crecimiento y desarrollar ideas que fortalezcan la identidad y el posicionamiento de las marcas.",
        "En el área de Estrategia e Investigación apoya los procesos de investigación de mercado, el análisis de tendencias, la identificación de oportunidades de crecimiento y el desarrollo de estrategias creativas para fortalecer el posicionamiento de Forest Media Récords y sus artistas. También apoya la exploración de nuevas herramientas tecnológicas y soluciones de inteligencia artificial para optimizar procesos internos y potenciar el desarrollo de la compañía.",
      ],
      en: [
        "Jose Manuel Chaverra is a Psychology student with a background in business administration, interested in research, innovation and the strategic development of projects in the music industry. He brings a creative, analytical outlook, with an interest in understanding how audiences behave, spotting opportunities for growth and developing ideas that strengthen the identity and positioning of brands.",
        "In Strategy and Research he supports market research, trend analysis, the search for growth opportunities and the creative strategies that strengthen the positioning of Forest Media Récords and its artists. He also helps explore new technology tools and artificial intelligence solutions to streamline internal processes and drive the company's development.",
      ],
    },
  },
  {
    from: "developer",
    mark: site.credits.initials,
    group: "desarrollo",
    role: {
      es: "Director de Producto Digital y Operaciones · Desarrollador de software",
      en: "Digital Product & Operations Director · Software developer",
    },
    facts: {
      born: same("2005"),
      origin: same("Medellín"),
      raised: same("Bello"),
      base: same("Bello"),
      joined: { es: "Septiembre de 2026", en: "September 2026" },
      areas: {
        es: "Producto digital · Operaciones · Desarrollo de software",
        en: "Digital product · Operations · Software development",
      },
    },
    bio: {
      es: [
        "Daniel Colorado nació en Medellín en 2005 y creció en Bello, donde vive hoy. Estudia Ingeniería Informática en la Institución Universitaria de Envigado desde 2022 y lleva unos cinco años construyendo software y productos digitales, desde una plataforma académica hasta microaplicaciones como Papertrail, que lee facturas y las exporta a hojas de Excel.",
        "Su fuerte es el desarrollo con inteligencia artificial: la programación agéntica, la arquitectura de software y el trabajo con herramientas como Claude Code. Construir con IA y código no es solo su oficio: es su pasión.",
        "Desde septiembre de 2026 es el Director de Producto Digital y Operaciones y el desarrollador de software oficial de Forest Media Récords, y diseñó y desarrolló todo este sitio web. La música no era su mundo, pero trabajar con los artistas del sello lo ha conectado con ella, y hoy pone la tecnología al servicio de su crecimiento.",
      ],
      en: [
        "Daniel Colorado was born in Medellín in 2005 and grew up in Bello, where he still lives. He has been studying Computer Engineering at the Institución Universitaria de Envigado since 2022 and has spent about five years building software and digital products, from an academic platform to micro apps such as Papertrail, which reads invoices and exports them to Excel spreadsheets.",
        "His strength is AI-driven development: agentic programming, software architecture and working with tools like Claude Code. Building with AI and code isn't just his trade: it's his passion.",
        "Since September 2026 he has been Forest Media Récords' Digital Product & Operations Director and official software developer, and he designed and built this entire website. Music wasn't his world at first, but working with the label's artists has drawn him into it, and today he puts technology to work for their growth.",
      ],
    },
  },
];

/** One shape for every member, whatever file their details come from. */
export type TeamMember = {
  key: string;
  mark: string;
  group: TeamGroup;
  tag?: TeamTag;
  /** The public name: the tab and the big stencil line. */
  name: string;
  /** The full name under it, when it differs from the public name. */
  fullName?: string;
  knownAs?: string;
  role: Text;
  bio: Paragraphs | null;
  /** Facts in display order; only the ones on file. */
  facts: { key: TeamFactKey; value: Text }[];
  /** Where to see more: the roster section or their channel. */
  link?: { kind: "roster" | "channel"; href: string };
};

const ORDER: TeamFactKey[] = ["born", "origin", "raised", "base", "city", "genres", "joined", "areas"];
const factList = (f: Partial<Record<TeamFactKey, Text>>) =>
  ORDER.filter((k) => f[k] && f[k]!.es).map((k) => ({ key: k, value: f[k]! }));

function resolve(e: Entry): TeamMember | null {
  const base = { mark: e.mark, group: e.group, tag: e.tag };
  if (e.from === "own") {
    return {
      ...base,
      key: e.key,
      name: e.name,
      knownAs: e.knownAs,
      role: e.role,
      bio: e.bio ?? null,
      facts: factList(e.facts ?? {}),
    };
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
      role: e.role ?? p.role,
      bio: hidden ? null : p.bio,
      facts: hidden ? [] : factList({ city: same(p.city), genres: same(p.genres.join(" · ")) }),
      link: { kind: "roster", href: "#artistas" },
    };
  }
  if (e.from === "streamer") {
    const s = streamers.find((x) => x.slug === e.slug);
    if (!s) return null;
    const p = s.profile;
    return {
      ...base,
      key: `streamer-${s.slug}`,
      name: s.handle,
      fullName: e.fullName ?? s.name,
      role: e.role ?? p.role,
      bio: p.sample ? null : p.bio,
      facts: p.sample ? [] : factList({ origin: same(p.origin ?? ""), base: same(p.base ?? "") }),
      link: { kind: "channel", href: s.url },
    };
  }
  if (e.from !== "developer") return null;
  return {
    ...base,
    key: "developer",
    name: site.credits.name,
    role: e.role,
    bio: e.bio ?? null,
    facts: factList(e.facts ?? {}),
  };
}

export function teamMembers(): TeamMember[] {
  return entries.map(resolve).filter((m): m is TeamMember => m !== null);
}

/** Consecutive runs of the same area, for the labels over the tab rail. */
export function teamClusters(members: TeamMember[]) {
  const out: { group: TeamGroup; members: TeamMember[] }[] = [];
  for (const m of members) {
    const last = out[out.length - 1];
    if (last && last.group === m.group) last.members.push(m);
    else out.push({ group: m.group, members: [m] });
  }
  return out;
}
