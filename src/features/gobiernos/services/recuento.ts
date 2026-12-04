import type { Asunto } from "../../../shared/services/asuntos.ts";
import { grupoDe } from "../../../shared/services/grupos.ts";
import { ladosDe } from "../../../shared/services/protagonistas.ts";

/** Cuántas veces se votó y cuáles se apoyaron o se rechazaron, para poder comprobarlas. */
export interface Fila {
  nombre: string;
  total: number;
  favor: Asunto[];
  contra: Asunto[];
}

export const DEL_GOBIERNO = "La presentó el Gobierno";
export const SIN_AUTOR = "No consta quién la presentó";
/** Quien presenta se escribe de varias formas; se iguala al nombre con el que ese partido vota. */
const ALIAS: Record<string, string> = { PP: "Partido Popular", ERC: "Esquerra Republicana", "Grupo Mixto (partidos pequeños)": "Grupo Mixto", Plural: "Grupo Plural" };

export function proponente(autor: string): string {
  const quien = autor.replace(/^La presentó (el grupo de |el grupo |el )?/, "");
  return quien.startsWith("Parlamento") ? `el ${quien}` : ALIAS[quien] ?? quien;
}

export const nombreDePartido = (siglas: string): string => (siglas === "PP" ? "Partido Popular" : siglas);

export const presentes = (a: Asunto): string[] => [...new Set(a.reparto?.grupos.map((g) => grupoDe(g.grupo).nombre) ?? [])];

function sumar(filas: Map<string, Fila>, nombre: string, a: Asunto, partido: string): void {
  const fila = filas.get(nombre) ?? { nombre, total: 0, favor: [], contra: [] };
  const { favor, contra } = ladosDe(a);
  fila.total++;
  if (favor.includes(partido)) fila.favor.push(a);
  if (contra.includes(partido)) fila.contra.push(a);
  filas.set(nombre, fila);
}

const ordenar = (filas: Map<string, Fila>) => [...filas.values()].sort((a, b) => b.total - a.total || a.nombre.localeCompare(b.nombre));

/** Qué votaron los partidos ante lo que cumple `suyo`, sin contar a quien lo presentó. */
function ante(asuntos: Asunto[], suyo: (a: Asunto) => boolean, excluido: string): Fila[] {
  const filas = new Map<string, Fila>();
  for (const a of asuntos) {
    if (!suyo(a)) continue;
    for (const partido of presentes(a)) {
      if (partido !== excluido && partido !== "Sin grupo") sumar(filas, partido, a, partido);
    }
  }
  return ordenar(filas);
}

/** Qué votó cada partido ante lo que presentó el Gobierno. */
export const anteElGobierno = (asuntos: Asunto[], gobernante: string): Fila[] => ante(asuntos, (a) => a.autor === DEL_GOBIERNO, gobernante);

/** Qué votaron los demás ante lo que presentó un partido. */
export const anteUnPartido = (asuntos: Asunto[], quien: string): Fila[] =>
  ante(asuntos, (a) => a.autor !== DEL_GOBIERNO && a.autor !== SIN_AUTOR && proponente(a.autor) === quien, quien);

/** Qué votó un partido (el del Gobierno u otro) ante lo que presentaron los demás. */
export function delGobernante(asuntos: Asunto[], gobernante: string): Fila[] {
  const filas = new Map<string, Fila>();
  for (const a of asuntos) {
    if (a.autor === DEL_GOBIERNO || a.autor === SIN_AUTOR) continue;
    const quien = proponente(a.autor);
    if (quien !== gobernante && presentes(a).includes(gobernante)) sumar(filas, quien, a, gobernante);
  }
  return ordenar(filas);
}
