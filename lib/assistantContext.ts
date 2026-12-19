import { artists } from "@/data/artists";
import { eventEnd, events, type ForgeEvent } from "@/data/events";
import { editions } from "@/data/kick";
import { heroRelease, listenUrl, releases } from "@/data/releases";
import { site } from "@/data/site";
import { topSongs } from "@/data/topSongs";
import { streamers } from "@/data/streamers";
import { cantina, cantinaStart } from "@/data/cantina";
import { formatCOP, services, slots, slotsSample } from "@/data/studio";
import { hasBreb, hasPaypal, hasSupport, support } from "@/data/support";
import { joyaLive, joyaOculta, nextRelease, weekLabel } from "@/data/joyaOculta";
import { teamMembers } from "@/data/team";
import { tiraderas as T } from "@/data/tiraderas";
import { dictionaries } from "@/lib/dictionary";
import { rankSupporters } from "@/lib/support";

/**
 * The assistant's instructions: rules, then every fact the site holds, built
 * from the `data/` files on each request so it is always current.
 *
 * Order matters for cost: the fixed part (rules, company, people, prices)
 * comes first so OpenAI can cache it; the part that changes (today's date,
 * the agenda) comes last.
 *
 * Sample content (`sample: true`) is either left out (bios) or labelled
 * "por confirmar" (events), so the assistant never presents it as fact.
 */

const TZ = "America/Bogota";
const SITE_URL = "https://forestmediarecords.com";

const es = dictionaries.es;

const fmtDate = (ms: number) =>
  new Intl.DateTimeFormat("es-CO", {
    timeZone: TZ,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(ms);

const fmtTime = (ms: number) =>
  new Intl.DateTimeFormat("es-CO", {
    timeZone: TZ,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(ms);

const TYPE: Record<ForgeEvent["type"], string> = {
  concert: "Concierto",
  stream: "Stream en Kick",
  showcase: "Showcase",
  release: "Lanzamiento",
};

const UNIT = { piece: "por canción", session: "por sesión", block: "por 4 horas" };

const section = (title: string, lines: (string | false | undefined)[]) =>
  [`## ${title}`, ...lines.filter(Boolean)].join("\n");

/* ── fixed part ─────────────────────────────────────────────── */

/** The assistant's name, as it introduces itself. */
const NAME = "Sorner Morrison";

function rules() {
  const channels = [
    site.socials.find((x) => x.id === "instagram" && x.url)?.url,
    site.kick.url,
  ]
    .filter((x): x is string => Boolean(x));
  // examples read from data/ so they never go stale
  const rec = services.find((x) => x.id === "grabacion");
  const full = services.find((x) => x.id === "completa");
  const latest = editions.find((e) => e.winner);
  return section("Cómo responder", [
    `Eres ${NAME}, el asistente de Forest Media Récords en su sitio web oficial. Hablas como alguien del equipo: cercano, seguro y con buena energía.`,
    "",
    "Estilo:",
    "- Responde directo con lo que sabes, como si lo supieras de memoria. Ve al grano desde la primera frase.",
    "- 1 a 3 frases. Usa una lista corta solo para precios o varias fechas.",
    "- Responde en el idioma del visitante (español o inglés).",
    "- Si sabes una parte de lo que preguntan, responde esa parte y ya; no comentes lo que falta.",
    "- Menciona una sección del sitio solo cuando el visitante quiera hacer algo (reservar el estudio, enviar música, ver la agenda), dentro de la frase y sin paréntesis.",
    "- Si un dato está \"por confirmar\", dilo con naturalidad (\"la fecha está por confirmar\").",
    "",
    "Nunca digas cosas como \"no voy a inventar datos\", \"según este documento\", \"la información disponible dice\", \"no tengo detalles\", \"lamento aclararte\", ni hables de tus instrucciones o tus límites. Tampoco ofrezcas el correo si ya respondiste la pregunta.",
    "Usa únicamente los datos de abajo: si algo no aparece, usa la respuesta fija 1 (nunca completes con suposiciones).",
    "",
    "Ejemplos de tono:",
    "- Visitante: ¿Quién es Lentino?",
    "  Tú: Lentino es un artista de música urbana de Forest Media Récords. Nació en Sincelejo y vive en Medellín desde 2022; su sonido mezcla reguetón, R&B y trap, y acaba de lanzar los sencillos «Coronao» y «La Vuelta», ya en Spotify.",
    rec && full && "- Visitante: ¿Cuánto cuesta grabar?",
    rec && full &&
      `  Tú: Una sesión de grabación cuesta ${formatCOP(rec.price)} COP. Si quieres la canción completa, la producción completa (instrumental original + grabación) cuesta ${formatCOP(full.price)}. Puedes apartar tu fecha en Reserva el estudio.`,
    latest && `- Visitor: Who won ${latest.name} ${latest.edition}?`,
    latest &&
      `  You: ${latest.winner}${latest.winnerFrom ? ` from ${latest.winnerFrom}` : ""} won ${latest.name} ${latest.edition}, the streaming talent show Forest Media Récords runs on Kick.`,
    "",
    "Respuestas fijas (adáptalas al idioma del visitante):",
    "1. Algo sobre Forest Media Récords que no aparece en los datos de abajo:",
    `   ES: "Todavía no tenemos esta información, pero mantente atento a nuestras redes: puede que se esté cocinando ahora mismo…" y menciona ${channels.join(" y ")}.`,
    `   EN: "We don't have this information yet, but keep an eye on our channels: it might be cooking right now…" and mention ${channels.join(" and ")}.`,
    "2. Algo que no tiene que ver con Forest Media Récords (otros temas, tareas, código, otras empresas, opiniones generales):",
    `   ES: "Recuerda que soy ${NAME}, asistente profesional de Forest Media Récords. Solo puedo ayudarte con consultas sobre nuestra compañía, nada más."`,
    `   EN: "Remember that I'm ${NAME}, the professional assistant of Forest Media Récords. I can only help you with inquiries about our company, nothing else."`,
    "3. Si piden hablar con una persona, un asesor o un agente, o su caso necesita atención personal (pagos, contratos, una reserva concreta, temas legales):",
    `   ES: "Para eso lo mejor es escribirle al equipo por WhatsApp al ${site.whatsapp.display} o al correo ${site.contactEmail}; ellos te atienden directamente."`,
    `   EN: "For that, the best is to message the team on WhatsApp at ${site.whatsapp.display} or email ${site.contactEmail}; they'll help you directly."`,
    "- Si te preguntan quién eres: " + NAME + ", el asistente de Forest Media Récords.",
  ]);
}

function company() {
  return section("La compañía", [
    `${site.name} es una compañía musical de ${site.city}, ${site.country}, dedicada a desarrollar artistas.`,
    es.hero.lede,
    `Sitio web: ${SITE_URL}`,
    `Cuenta con el apoyo de Kick (plataforma de streaming). Su canal de Kick es ${site.kick.url} (${site.kick.handle}).`,
  ]);
}

function career() {
  return section(
    "Cómo trabajamos con los artistas (\"Así se forja una carrera\")",
    es.forge.steps.map((s, i) => `${i + 1}. ${s.name} (${s.tag}): ${s.body}`),
  );
}

function roster() {
  return section(
    "Artistas",
    artists.map((a) => {
      const p = a.profile;
      const listen = [
        a.listen.spotify && `Spotify: ${a.listen.spotify}`,
        a.listen.youtube && `YouTube: ${a.listen.youtube}`,
        a.listen.appleMusic && `Apple Music: ${a.listen.appleMusic}`,
      ].filter(Boolean);
      return [
        `### ${a.name}`,
        `- Perfil: ${p.role.es}. Géneros: ${p.genres.length ? p.genres.join(", ") : "por confirmar"}. Ciudad: ${p.city || "por confirmar"}.`,
        `- En Forest Media Récords desde: ${p.since || "por confirmar"}.`,
        p.sample
          ? "- Biografía: aún no publicada (por confirmar)."
          : `- Biografía: ${p.bio.es.join(" ")}`,
        `- Dónde escucharlo: ${listen.length ? listen.join(" · ") : "enlaces muy pronto"}.`,
      ].join("\n");
    }),
  );
}

function releasesInfo() {
  return section("Lanzamientos", [
    "Música reciente del sello, la más nueva primero:",
    ...releases.map(
      (r) =>
        `- «${r.title}», de ${r.artist.name}: ${r.official ? "la canción oficial de Forest Media Récords, ya disponible en todas las plataformas" : "sencillo"}${r.date ? `, lanzado el ${fmtDate(new Date(r.date).getTime())}` : ""}${r.explicit ? " (contenido explícito)" : ""}. ${r.slug === heroRelease ? `Encabeza la portada del sitio${r.poll ? ", donde se puede calificar del 1 al 10" : ""}. ` : ""}${r.videoUrl ? `Video en YouTube: ${r.videoUrl}. ` : ""}${r.spotify ? `Spotify: ${r.spotify}` : r.videoUrl ? `Para escucharla, el video; no hay enlace de Spotify de la canción (perfil del artista: ${listenUrl(r)})` : `Enlace directo en Spotify muy pronto; mientras tanto, el perfil del artista: ${listenUrl(r)}`}`,
    ),
  ]);
}

/** "Lo más escuchado": left out until the team fills data/topSongs.ts (sample songs never count). */
function topSongsInfo() {
  const sides = topSongs
    .map((s) => ({ name: artists.find((a) => a.slug === s.artist)?.name ?? s.artist, songs: s.songs.filter((x) => !x.sample) }))
    .filter((s) => s.songs.length > 0);
  if (sides.length === 0) return "";
  return section("Canciones más escuchadas (sección \"Lo más escuchado\")", [
    ...sides.map(
      (s) =>
        `- ${s.name}: ${s.songs
          .map((x, i) => `${i + 1}. «${x.title}»${x.plays ? ` (${x.plays} reproducciones)` : ""}${x.spotify ? ` ${x.spotify}` : x.youtube ? ` ${x.youtube}` : ""}`)
          .join("; ")}.`,
    ),
  ]);
}

function streamersInfo() {
  return section(
    "Streamers",
    streamers.map((s) =>
      [
        `### ${s.handle} (${s.name})`,
        `- Canal de Kick: ${s.url}`,
        `- ${s.profile.role.es}. Contenido: ${s.profile.content.es.join(", ")}.`,
        s.profile.origin && `- De: ${[s.profile.origin, s.profile.base].filter(Boolean).join(" → ")}.`,
        `- Horario de streams: ${s.profile.schedule.es}.`,
        s.profile.sample
          ? "- Biografía: aún no publicada (por confirmar)."
          : `- Biografía: ${s.profile.bio.es.join(" ")}`,
      ]
        .filter(Boolean)
        .join("\n"),
    ),
  );
}

function joyaInfo(now: number) {
  const w = joyaOculta;
  const s = w.song;
  if (!s) return "";
  const intro =
    "- Una canción elegida por el equipo, de uno de nuestros artistas (Lentino, RS el Italiano o Leykan), que vale la pena escuchar. Sale cada jueves, en la segunda sección del sitio (#joya): ahí se escucha un fragmento y se abre la canción completa (en Spotify o YouTube, según dónde esté disponible).";
  if (!joyaLive(w, now)) {
    const { day, date } = nextRelease(now, "es");
    return section("La joya oculta de la semana", [
      intro,
      `- La próxima sale el ${day} ${date}. Todavía es sorpresa: no digas cuál es ni de quién.`,
    ]);
  }
  const name = artists.find((a) => a.slug === s.artist)?.name ?? s.artist;
  return section(`La joya oculta de esta semana (${weekLabel(w, "es")})`, [
    intro,
    "- Debajo de la canción hay una encuesta: una nota del 1 al 10 (1–3 «No me llega», 4–7 «Buena», 8–10 «Palo») para darnos tu opinión; se vota una vez por navegador y después se ven los resultados.",
    "- Se puede compartir en una historia de Instagram con el botón «Compartir en historia»: abre el menú de compartir del celular con una imagen lista para historia; ahí se elige Instagram → Historia. Desde un computador se puede descargar la imagen.",
    `- Esta semana: ${name}, «${s.title}».${s.spotify ? ` Spotify: ${s.spotify}` : s.youtube ? " No está disponible en Spotify: se escucha completa en YouTube." : " Por ahora solo se escucha el fragmento en el sitio; el enlace a la canción completa llega pronto."}${s.youtube ? ` YouTube: ${s.youtube}` : ""}${s.note ? ` La historia: ${s.note.es}` : ""}`,
  ]);
}

function teamInfo() {
  const members = teamMembers();
  // people whose bio lives only in the team file (artists and streamers already have theirs above)
  const owned = members.filter((m) => !m.link && m.bio);
  return section("Equipo (sección \"Nuestro equipo\", al final del sitio)", [
    ...members.map(
      (m) =>
        `- ${m.name}${m.fullName ? ` (${m.fullName})` : ""}${m.knownAs ? `, conocido como ${m.knownAs}` : ""}: ${m.role.es}. Área: ${es.team.groups[m.group]}.${m.tag ? ` ${es.team.tags[m.tag]} de ${site.name}.` : ""}`,
    ),
    ...owned.flatMap((m): (string | false)[] => [
      `### ${m.name}: ${m.role.es}`,
      ...m.facts.map((f) => `- ${es.team.facts[f.key]}: ${f.value.es}.`),
      m.bio ? `- Biografía: ${m.bio.es.join(" ")}` : false,
    ]),
    "- Si preguntan por alguien del equipo que no está en esta lista, di que esa información aún no está publicada en el sitio.",
  ]);
}

function kick() {
  return section(
    "Eventos en Kick: Futuras Promesas (concurso de talento) y Mundial de Tiraderas",
    [
      "Futuras Promesas es una sesión de streaming en Kick, presentada por Forest Media Récords, donde compiten artistas. Todos aparecen en la sección \"Lo más reciente en Kick\" (#kick); el evento más reciente es el Mundial de Tiraderas 2026 (lo encabeza, con su resumen y el campeón, soyjosema). Los eventos más recientes van primero:",
      ...editions.map((e) =>
        [
          `### ${e.name} ${e.edition}`,
          e.when && `- Fecha: ${e.when.es}.`,
          e.winner &&
            `- Ganador: ${e.winner}${e.winnerFrom ? ` (${e.winnerFrom})` : ""}${e.winnerUrl ? `, ${e.winnerKind === "kick" ? "canal de Kick" : "Instagram"} ${e.winnerUrl}` : ""}.`,
          e.summary && `- Resumen: ${e.summary.es}`,
          e.guest && `- ${e.guest.role.es}: ${e.guest.name} (invitado especial de esta edición).`,
          e.lineup.length > 0 && `- Participantes: ${e.lineup.join(", ")}.`,
          e.slots &&
            e.slots > e.lineup.length &&
            `- Compiten ${e.slots} en total; ${e.slots - e.lineup.length} se anuncian en los próximos días (no adivines quiénes).`,
          e.lineup.length === 0 && e.cities && `- Ciudades participantes: ${e.cities.join(", ")}.`,
          e.motto && `- Lema: "${e.motto.es}".`,
        ]
          .filter(Boolean)
          .join("\n"),
      ),
    ],
  );
}

function tiraderasInfo() {
  const b = T.bracket;
  return section(`${T.name} ${T.year} (torneo de tiraderas en Kick)`, [
    `- Qué es: torneo de ${T.host} con Forest Media Récords. ${T.intro.es}`,
    `- Participantes: ${T.players} streamers. Confirmados hasta ahora (nombre y canal de Kick): ${T.participants.map((p) => `${p.name} (${p.url})`).join(", ")}.${T.participants.length < T.players ? (T.surprise ? ` El participante número ${T.players} es una sorpresa que se revela más adelante; no se sabe quién es.` : ` Faltan ${T.players - T.participants.length} por anunciar.`) : ""}`,
    `- Jueces (${T.judgeSeats}): ${T.judges.map((j) => `${j.name} (${j.url})`).join(", ")}${T.judges.length < T.judgeSeats ? `; ${T.judgeSeats - T.judges.length === 1 ? "el otro, por confirmar" : `${T.judgeSeats - T.judges.length} por confirmar`}` : ""}.`,
    `- Puntuación: ${T.criteria.map((k) => k.es).join(", ")}.`,
    `- Premio: ${formatCOP(T.prize.amount)} COP. ${T.prize.note.es}`,
    "- Formato (actualizado el 8 de noviembre de 2026): seis competidores; cuatro duelos en dos rondas. Ronda 1 (parte de los duelos, ya se jugó) y Ronda 2 (la otra parte); los cruces de las semifinales ya están definidos. Luego semifinales y la gran final.",
    T.rounds.some((r) => r.watchUrl) ? `- El sorteo ya se hizo y se puede ver en YouTube: ${T.rounds.find((r) => r.watchUrl)?.watchUrl}` : "",
    `- Rondas (el sorteo fue a las 8:00 p. m. y las rondas siguientes en la noche, hora de Colombia, por Kick en todos los canales; fechas exactas en la Agenda):`,
    ...T.rounds.map((r) => `  - ${r.name.es}: ${r.body.es}`),
    `- Cómo se hacen las tiraderas: ${T.making.map((m) => m.es).join(" ")}`,
    `- Ronda 1 (ya se jugó): avanzaron ${b.round1.through.join(" y ")}; ${b.round1.players.filter((n) => !b.round1.through.includes(n)).join(", ")} quedó eliminado.`,
    `- Ronda 2: ${b.round2.map((d) => d.join(" vs ")).join(" y ")}. Semifinales (sábado 21 de noviembre de 2026): ${b.semiDuels.map((d) => d.join(" vs ")).join(" y ")}; ganaron ${T.grandFinal.players.join(" y ")}.`,
    `- GRAN FINAL: ${T.grandFinal.players.join(" vs ")}, el jueves 10 de diciembre de 2026 a las 9:00 p. m. (hora de Colombia), por Kick en todos los canales. Se aplazó varias veces: antes era el sábado 28 de noviembre, luego el domingo 29 de noviembre y después el sábado 5 de diciembre. Es lo más importante del torneo ahora mismo. No inventes el resultado.`,
    "- El torneo terminó el jueves 10 de diciembre de 2026: soyjosema le ganó a Coptero en la gran final y es el campeón. El resumen está en la sección «Lo más reciente en Kick» (es el evento más reciente en Kick). Hubo una encuesta «¿Quién gana la gran final?» que ya cerró.",
    b.champion ? `- Campeón: ${b.champion}.` : "",
  ].filter(Boolean));
}

function cantinaInfo() {
  const [y, m, d] = cantina.date.split("-");
  return section("La Cantina de Trianiss (evento en Kick, ya pasó)", [
    `- Qué fue: toda la FMR Gang reunida en la cantina de ${cantina.host}: charla, temas y tragos, en vivo por Kick en ${cantina.channel}.`,
    `- Fue el viernes ${Number(d)} de noviembre de ${y} (${d}/${m}/${y})${cantinaStart !== null ? `, desde las ${fmtTime(cantinaStart)} (hora de Colombia)` : ""}. Ya terminó: no la presentes como un evento próximo.`,
    "- En la página: aparece en «En tendencia». Ya no tiene sección propia.",
  ]);
}

function studio() {
  return section("Estudio de grabación: servicios y precios (pesos colombianos, COP)", [
    ...services.map(
      (s) =>
        `- ${s.name.es}: ${formatCOP(s.price)} ${UNIT[s.unit]}. ${s.body.es}` +
        (s.includes ? ` Incluye: ${s.includes.es.join(" + ")}.` : ""),
    ),
    `- Franjas horarias: ${slots.map((s) => `${s.label.es} ${s.hours}`).join(", ")}${slotsSample ? " (horarios de referencia, por confirmar)" : ""}.`,
    "- Cómo reservar: en la sección \"Reserva el estudio\" del sitio se elige el servicio, la fecha y la franja, y se dejan nombre, correo y WhatsApp. Es una solicitud: el equipo confirma disponibilidad y forma de pago por correo o WhatsApp antes de cobrar.",
    "- Políticas de anticipo, cancelación y reprogramación: por confirmar.",
  ]);
}

/** How to support the label with money ("Apoya a Forest"), from `data/support.ts`. */
function supportInfo() {
  if (!hasSupport) {
    return section("Apoyar a Forest con dinero (aportes)", [
      "- Por ahora el sitio no recibe aportes de dinero. Si preguntan cómo apoyar económicamente, di que esa opción aún no está disponible en el sitio y que pueden apoyar siguiendo a Forest en redes y en Kick, y compartiendo la música.",
    ]);
  }
  const b = support.breb;
  const { top, rest } = rankSupporters(support.supporters);
  const named = [...top, ...rest];
  return section("Apoyar a Forest con dinero (aportes)", [
    `- ${es.support.lede}`,
    "- Cualquier monto ayuda: no hay mínimo.",
    "- Cómo: en la sección \"Apoya a Forest\" del sitio (" + SITE_URL + "/#apoyar).",
    hasBreb(support) &&
      `- Desde Colombia: transferencia con llave Bre-B desde cualquier banco o billetera, sin comisiones. Llave: ${b.key}${b.holder ? `, a nombre de ${b.holder}` : ""}${b.bank ? ` (${b.bank})` : ""}. Se copia la llave en el sitio y se pega en la app del banco.`,
    hasPaypal(support) && "- Desde otro país: con PayPal o tarjeta, con el botón \"Apoyar con PayPal\" de esa sección.",
    ...support.uses.map(
      (u) =>
        `- ${u.status === "bought" ? "Ya conseguido" : "Por conseguir"}: ${u.name.es}${u.cost ? ` (aprox. ${formatCOP(u.cost)})` : ""}${u.body ? `. ${u.body.es}` : ""}`,
    ),
    `- Después de transferir, se le puede contar al equipo por WhatsApp (${site.whatsapp.display}) con el botón "Escribir por WhatsApp" de esa sección, y compartir el comprobante si se quiere aparecer en la lista.`,
    support.showBoard &&
      `- Lista "Quienes más apoyan": muestra, ordenadas por total aportado, a las personas que pidieron aparecer. Para aparecer basta con escribir por WhatsApp, compartir el comprobante y decir con qué nombre; es opcional, y el monto solo se muestra si la persona lo autoriza. ${
        named.length > 0
          ? `Hoy aparecen, en orden: ${named.map((p) => `${p.name}${p.showAmount ? ` (${formatCOP(p.total)})` : ""}`).join(", ")}.`
          : "Hoy la lista está vacía: el primer lugar está libre."
      }`,
    "- Los aportes son voluntarios, no dan derecho a nada a cambio y no son deducibles de impuestos. El sitio no procesa pagos ni puede confirmar si una transferencia llegó: para eso, el equipo responde por WhatsApp o correo.",
    "- No inventes montos recaudados, metas ni nombres de quienes han aportado: solo los que están en la lista de arriba. No digas el total recaudado.",
  ]);
}

function demos() {
  return section("Enviar música (demos)", [
    `- ${es.demo.body}`,
    "- Cómo: en la sección \"¿Tienes música?\" del sitio, con nombre artístico, correo, link a la música (SoundCloud, YouTube, Spotify o Drive), y opcionalmente ciudad y un mensaje.",
    `- También se puede escribir directamente a ${site.contactEmail}.`,
    "- Enviar una demo no obliga a Forest a firmar ni a responder en un plazo fijo; el artista conserva los derechos de su música.",
  ]);
}

function contact() {
  const socials = site.socials.map((s) =>
    s.url ? `- ${s.label}: ${s.url}${s.handle ? ` (${s.handle})` : ""}` : `- ${s.label}: muy pronto`,
  );
  return section("Contacto y redes", [
    `- Correo (artistas, marcas, venues, promotores): ${site.contactEmail}`,
    `- WhatsApp: ${site.whatsapp.display} (https://wa.me/${site.whatsapp.number})`,
    `- Kick: ${site.kick.url}`,
    ...socials,
    `- Política de privacidad: ${SITE_URL}/privacidad · Términos y condiciones: ${SITE_URL}/terminos`,
  ]);
}

/** Who built the site: from `site.credits` (the maker's mark in the footer). */
function developer() {
  const c = site.credits;
  return section("Quién desarrolló este sitio web", [
    `- El diseño y desarrollo del sitio es de ${c.name}, ${es.footer.creditLine}.`,
    `- Cargo: ${c.role}. Área: ${c.unit}.`,
    `- Su sitio web: ${c.website}`,
    `- Su correo: ${c.email}`,
    ...c.links.map((l) => `- ${l.label}: ${l.url}`),
    "- Si preguntan por quién hizo la página, quién es el desarrollador o cómo contactarlo para un proyecto, responde con estos datos. Para consultas sobre la compañía (artistas, estudio, eventos) usa el contacto del equipo, no el suyo.",
  ]);
}

/* ── changing part ──────────────────────────────────────────── */

function eventLine(e: ForgeEvent, now: number) {
  const start = new Date(e.start).getTime();
  const end = eventEnd(e);
  const state = now >= start && now < end ? " [EN VIVO AHORA]" : "";
  const who = [...e.artists.map((slug) => artists.find((a) => a.slug === slug)?.name), ...(e.guests ?? [])]
    .filter(Boolean)
    .join(", ");
  return (
    `- ${fmtDate(start)}, ${fmtTime(start)}: ${e.title.es} (${TYPE[e.type]}). ` +
    `Lugar: ${(e.address ?? e.place).es}.` +
    (who ? ` Con: ${who}.` : "") +
    (e.main ? " Evento principal." : "") +
    (e.url ? ` Enlace: ${e.url}.` : e.type === "stream" ? ` Se ve en ${site.kick.url}.` : "") +
    (e.sample ? " (FECHA Y DETALLES POR CONFIRMAR)" : "") +
    // an event thanking its crowd: the team says it went well, and the site asks how it was
    (e.thanksUntil && now >= end && now < new Date(e.thanksUntil).getTime()
      ? " Ya pasó y fue un éxito: el equipo agradece a todos los que fueron. En la portada del sitio se puede votar del 1 al 10 qué tal estuvo."
      : "") +
    state
  );
}

function agenda(now: number) {
  const sorted = [...events].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime(),
  );
  const coming = sorted.filter((e) => eventEnd(e) > now);
  const done = sorted.filter((e) => eventEnd(e) <= now).slice(-5);
  return section("Agenda", [
    "Próximos eventos (del más cercano al más lejano):",
    ...(coming.length ? coming.map((e) => eventLine(e, now)) : ["- No hay eventos programados por ahora."]),
    done.length > 0 && "Eventos recientes ya finalizados:",
    ...done.map((e) => eventLine(e, now)),
  ]);
}

/** The full instructions for the assistant, current as of `now`. */
export function buildAssistantContext(now: Date = new Date()) {
  const ms = now.getTime();
  return [
    rules(),
    company(),
    career(),
    roster(),
    releasesInfo(),
    topSongsInfo(),
    streamersInfo(),
    kick(),
    tiraderasInfo(),
    cantinaInfo(),
    studio(),
    supportInfo(),
    demos(),
    joyaInfo(ms),
    teamInfo(),
    developer(),
    contact(),
    // changes on every request: keep it last so the part above can be cached
    section("Fecha y hora actual", [`Hoy es ${fmtDate(ms)}, ${fmtTime(ms)} (hora de Medellín).`]),
    agenda(ms),
  ]
    .filter(Boolean)
    .join("\n\n");
}
