import type { Votacion } from "../types.ts";
import sencillos from "./titulos.json" with { type: "json" };
import { decayo, disueltoEntre } from "./legislaturas.ts";
import { esVotoDeCambiosDelSenado } from "./posturas.ts";
import { temaDe } from "./temas.ts";

/** Un asunto reúne todas las votaciones de una misma ley o decreto y da un único veredicto. */
export type Estado = "adelante" | "fracaso" | "debate" | "caducada";

export interface Asunto {
  id: string;
  /** Identificador para las direcciones; lo pone la web al cargar los datos. */
  codigo?: string;
  /** Título redactado para el público; si no lo hay, el oficial recortado. */
  titulo: string;
  oficial: string;
  tema: string;
  clase: "Ley" | "Decreto urgente";
  autor: string;
  estado: Estado;
  explicacion: string;
  fecha: string;
  decisiva: Votacion;
  /** Votación sobre la ley entera, la única que dice quién la apoyó; null si no la tenemos. */
  reparto: Votacion | null;
  normaId: string | null;
  /** Totales oficiales de votaciones de las que no hay voto por partido. */
  cifras?: { si: number; no: number; abstencion: number };
  /** Texto publicado en el BOE; null si no llegó a publicarse o no se ha podido identificar. */
  boeUrl: string | null;
}

interface Paso {
  estado: Estado;
  explicacion: string;
}

const TITULOS: Record<string, string> = sencillos;

const RDL = /Real Decreto[- ]ley\s+(\d+\/\d{4})/i;
const LEY = /(?:Proyecto|Proposición)(?: de reforma)? de (?:Ley|la)[\s\S]*/i;

/** Qué significa esta votación para la ley; null si es un paso menor (enmiendas, trámites). */
function paso(v: Votacion, esDecreto: boolean): Paso | null {
  const { titulo, expediente, aprobada } = v;
  if (/convalidaci/i.test(titulo)) {
    if (/^Tramitación como/i.test(expediente)) return null;
    return aprobada
      ? { estado: "adelante", explicacion: "El Congreso confirmó el decreto del Gobierno: sigue en vigor." }
      : { estado: "fracaso", explicacion: "El Congreso rechazó el decreto del Gobierno: dejó de aplicarse." };
  }
  if (esDecreto) return null;
  // La avocación decide quién vota la ley (el Pleno o una comisión), no si se aprueba.
  if (/avocaci[oó]n/i.test(expediente)) return null;
  if (esVotoDeCambiosDelSenado(titulo)) {
    return { estado: "adelante", explicacion: "Aprobada definitivamente, después de pasar por el Senado." };
  }
  if (/toma en consideraci/i.test(titulo)) {
    return aprobada
      ? { estado: "debate", explicacion: "El Congreso aceptó estudiarla. Todavía no es una ley." }
      : { estado: "fracaso", explicacion: "El Congreso no quiso ni estudiarla: se queda fuera." };
  }
  if (/debates? de totalidad/i.test(titulo)) {
    // Aquí se vota una enmienda contra la ley entera: si gana la enmienda, pierde la ley.
    return aprobada
      ? { estado: "fracaso", explicacion: "El Congreso votó rechazar la ley entera." }
      : { estado: "debate", explicacion: "Intentaron tumbar la ley entera y no lo consiguieron. Sigue en estudio." };
  }
  const final = /Votación (del dictamen|de conjunto)/i.test(expediente) && !/^Acuerdo/i.test(titulo);
  if (!final) return null;
  return aprobada
    ? { estado: "adelante", explicacion: "Aprobada por el Congreso. Puede faltar el Senado antes de aplicarse." }
    : { estado: "fracaso", explicacion: "No consiguió los votos necesarios en el Congreso." };
}

function nombreDe(expediente: string): string | null {
  const principal = expediente.split(/ · |\n/)[0]!;
  const decreto = principal.match(/Real Decreto[- ]ley\s+\d+\/\d{4}[\s\S]*/i);
  const texto = decreto && !LEY.test(principal.slice(0, decreto.index)) ? decreto[0] : principal.match(LEY)?.[0];
  return texto?.replace(/,?\s*por tener (el|la) mism[oa][\s\S]*$/i, "").replace(/\s*\(antes denominad[\s\S]*$/i, "").replace(/,?\s*presentad[ao]s? por[\s\S]*$/i, "") ?? null;
}

function sencillo(nombre: string): string {
  const corto = nombre
    .replace(/^Real Decreto[- ]ley\s+\d+\/\d{4},\s*de\s+\d{1,2}\s+de\s+\p{L}+,?\s*/iu, "")
    .replace(/^(Proyecto|Proposición)( de reforma)?( de)? (Ley Orgánica|Ley|la)( del (Grupo|Parlamento)[^,]*,)?,?\s*/i, "")
    .replace(/^Orgánica,?\s+/i, "")
    .replace(/^(de )?(por (la|el) que se|para)\s+/i, (m) => (/para/i.test(m) ? "Para " : "Se "))
    .replace(/^(de|sobre)\s+/i, "")
    .trim();
  return corto ? corto[0]!.toUpperCase() + corto.slice(1) : nombre;
}

/** Nombres de calle para los grupos que presentan propuestas. */
const PROPONENTES: [RegExp, string][] = [
  [/^socialista/i, "el PSOE"], [/^popular/i, "el PP"], [/^vox/i, "Vox"], [/sumar/i, "Sumar"], [/^republicano/i, "ERC"],
  [/^vasco/i, "el PNV"], [/^junts/i, "Junts"], [/bildu/i, "EH Bildu"], [/podemos/i, "Unidas Podemos"], [/^ciudadanos/i, "Ciudadanos"],
  [/^mixto/i, "el Grupo Mixto (partidos pequeños)"], [/^plural/i, "el Grupo Plural (partidos pequeños)"],
];
const SIN_AUTOR = "No consta quién la presentó";

function autorDe(nombre: string): string {
  const grupo = nombre.match(/del Grupo Parlamentario ([^,]+)/i)?.[1];
  if (grupo) return `La presentó ${PROPONENTES.find(([patron]) => patron.test(grupo))?.[1] ?? `el grupo ${grupo}`}`;
  const camara = nombre.match(/del Parlamento (de [^,]+),/i)?.[1];
  if (camara) return `La presentó el Parlamento ${camara}`;
  return /^(Real Decreto|Proyecto)/i.test(nombre) ? "La presentó el Gobierno" : SIN_AUTOR;
}

export function clave(nombre: string): string {
  const decreto = /^Real Decreto/i.test(nombre) ? nombre.match(RDL)?.[1] : undefined;
  return decreto ? `rdl ${decreto}` : sencillo(nombre).toLowerCase().replace(/\W+/g, " ").slice(0, 140);
}

const orden = (a: Votacion, b: Votacion) => a.fecha.localeCompare(b.fecha) || a.sesion - b.sesion || a.numero - b.numero;

export function construirAsuntos(votaciones: Votacion[]): Asunto[] {
  const asuntos = new Map<string, Asunto>();
  for (const v of [...votaciones].sort(orden)) {
    const nombre = nombreDe(v.expediente);
    if (!nombre) continue;
    const esDecreto = /^Real Decreto/i.test(nombre);
    const resultado = paso(v, esDecreto);
    if (!resultado) continue;
    const redactado = TITULOS[clave(nombre)];
    // Dos nombres con el mismo título redactado son la misma ley (cambió de nombre al tramitarse).
    const id = redactado ?? clave(nombre);
    let previo = asuntos.get(id);
    // Una propuesta sin terminar decae al disolverse las Cortes: si vuelve a votarse después, es otra iniciativa.
    // La anterior se queda con su fecha y su voto por partido, en el periodo en que se votó.
    if (previo?.estado === "debate" && disueltoEntre(previo.fecha, v.fecha)) {
      asuntos.set(`${id} · ${previo.fecha}`, { ...previo, id: `${id} · ${previo.fecha}` });
      asuntos.delete(id);
      previo = undefined;
    }
    const recortado = sencillo(nombre);
    // Tras el Senado solo se votan retoques: las cifras de la ley son las de su votación final anterior.
    const delSenado = esVotoDeCambiosDelSenado(v.titulo);
    const anterior = previo?.reparto?.aprobada && /Votación (del dictamen|de conjunto)/i.test(previo.reparto.expediente) ? previo.reparto : null;
    const reparto = delSenado ? anterior : v.asentimiento || v.grupos.length > 0 ? v : null;
    const nota = !delSenado ? "" : reparto
      ? " Las cifras son de cuando el Congreso votó la ley entera, antes de pasar por el Senado."
      : " No hay información suficiente sobre quién apoyó la ley entera.";
    asuntos.set(id, {
      id, titulo: redactado ?? recortado, oficial: nombre, tema: temaDe(`${redactado ?? ""} ${recortado}`), clase: esDecreto ? "Decreto urgente" : "Ley",
      autor: previo && previo.autor !== SIN_AUTOR ? previo.autor : autorDe(nombre),
      ...resultado, explicacion: resultado.explicacion + nota, fecha: v.fecha, decisiva: v, reparto,
      // Solo el número de un decreto urgente identifica su norma; en las leyes se cita la norma que se modifica.
      normaId: esDecreto ? v.normaId : null,
      boeUrl: null,
    });
  }
  for (const a of asuntos.values()) {
    if (a.estado !== "debate" || !decayo(a.fecha)) continue;
    a.estado = "caducada";
    a.explicacion = "Se presentó, pero el Congreso se disolvió para convocar elecciones y no nos consta que llegara a aprobarse.";
  }
  return [...asuntos.values()].sort((a, b) => b.fecha.localeCompare(a.fecha));
}
