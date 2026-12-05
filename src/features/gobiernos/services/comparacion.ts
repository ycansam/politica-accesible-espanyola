import type { Asunto } from "../../../shared/services/asuntos.ts";
import { ladosDe } from "../../../shared/services/protagonistas.ts";
import { DEL_GOBIERNO, presentes, proponente, SIN_AUTOR } from "./recuento.ts";

/** En «caido» el total es el mismo para todos: lo tumbado al Gobierno. En el resto, las votaciones de cada partido. */
export type Pregunta = "gobierno" | "aprobado" | "caido" | "caidoTodo" | "recibido";

/** `aFavor` y `enContra` son las leyes detrás de las cifras, sin repetir, para poder comprobarlas. */
export interface Barra { nombre: string; favor: number; contra: number; total: number; aFavor: Asunto[]; enContra: Asunto[] }

const CUENTA: Record<Exclude<Pregunta, "recibido">, (a: Asunto) => boolean> = {
  gobierno: (a) => a.autor === DEL_GOBIERNO,
  aprobado: (a) => a.estado === "adelante",
  caido: (a) => a.autor === DEL_GOBIERNO && a.estado === "fracaso",
  caidoTodo: (a) => a.estado === "fracaso",
};

/** Lo del Gobierno y lo de su grupo cuentan como un mismo proponente: el partido que gobierna. */
const quienPropuso = (a: Asunto, gobernante: string) => (a.autor === DEL_GOBIERNO ? gobernante : proponente(a.autor));

/** Quién propuso lo rechazado que tiene voto por partido, de más a menos propuestas. */
export function autoresDeLoCaido(asuntos: Asunto[], gobernante: string): { nombre: string; total: number }[] {
  const cuenta = new Map<string, number>();
  for (const a of asuntos) {
    if (a.estado !== "fracaso" || a.autor === SIN_AUTOR || !conVotos(a)) continue;
    const nombre = quienPropuso(a, gobernante);
    cuenta.set(nombre, (cuenta.get(nombre) ?? 0) + 1);
  }
  return [...cuenta].map(([nombre, total]) => ({ nombre, total })).sort((a, b) => b.total - a.total);
}

export const propuestasDe = (asuntos: Asunto[], autor: string, gobernante: string) =>
  asuntos.filter((a) => a.autor !== SIN_AUTOR && quienPropuso(a, gobernante) === autor);

const conVotos = (a: Asunto) => presentes(a).some((p) => p !== "Sin grupo");

/** Las cifras que sitúan lo rechazado: cuánto entra en el gráfico y cuánto se queda fuera. */
export function rechazos(asuntos: Asunto[]) {
  const caidas = asuntos.filter((a) => a.estado === "fracaso");
  const delGobierno = caidas.filter((a) => a.autor === DEL_GOBIERNO);
  return {
    todas: caidas.length,
    todasConVotos: caidas.filter(conVotos).length,
    gobierno: delGobierno.length,
    gobiernoConVotos: delGobierno.filter(conVotos).length,
    gobiernoSinTerminar: asuntos.filter((a) => a.autor === DEL_GOBIERNO && a.estado === "caducada").length,
  };
}

/** Una barra por partido. En «recibido» el partido es quien presenta y se cuentan los votos de los demás. */
export function comparar(asuntos: Asunto[], pregunta: Pregunta, gobernante: string): Barra[] {
  const barras = new Map<string, Barra>();
  const barra = (nombre: string) => {
    const b = barras.get(nombre) ?? { nombre, favor: 0, contra: 0, total: 0, aFavor: [], enContra: [] };
    barras.set(nombre, b);
    return b;
  };
  for (const a of asuntos) {
    const votaron = presentes(a).filter((p) => p !== "Sin grupo");
    if (!votaron.length) continue;
    const { favor, contra } = ladosDe(a);
    const anotar = (b: Barra, quien: string) => {
      b.total++;
      if (favor.includes(quien)) {
        b.favor++;
        if (b.aFavor.at(-1) !== a) b.aFavor.push(a);
      }
      if (contra.includes(quien)) {
        b.contra++;
        if (b.enContra.at(-1) !== a) b.enContra.push(a);
      }
    };
    if (pregunta === "recibido") {
      if (a.autor === SIN_AUTOR) continue;
      const autor = quienPropuso(a, gobernante);
      for (const p of votaron) if (p !== autor) anotar(barra(autor), p);
    } else if (CUENTA[pregunta](a)) {
      for (const p of votaron) if ((pregunta !== "gobierno" && pregunta !== "caido") || p !== gobernante) anotar(barra(p), p);
    }
  }
  if (pregunta === "caido") {
    const tumbadas = asuntos.filter((a) => CUENTA[pregunta](a) && conVotos(a)).length;
    for (const b of barras.values()) b.total = tumbadas;
  }
  // En lo rechazado interesa quién se opuso; en el resto, quién apoyó.
  const lado = pregunta === "caido" || pregunta === "caidoTodo" ? "contra" : "favor";
  return [...barras.values()].sort((a, b) => b[lado] / b.total - a[lado] / a.total || b.total - a.total);
}
