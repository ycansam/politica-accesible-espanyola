import type { Asunto } from "../../../shared/services/asuntos.ts";
import { ladosDe } from "../../../shared/services/protagonistas.ts";
import { DEL_GOBIERNO, presentes, proponente, SIN_AUTOR } from "./recuento.ts";

export type Pregunta = "gobierno" | "aprobado" | "caido" | "recibido";

/** `aFavor` y `enContra` son las leyes detrás de las cifras, sin repetir, para poder comprobarlas. */
export interface Barra { nombre: string; favor: number; contra: number; total: number; aFavor: Asunto[]; enContra: Asunto[] }

const CUENTA: Record<Exclude<Pregunta, "recibido">, (a: Asunto) => boolean> = {
  gobierno: (a) => a.autor === DEL_GOBIERNO,
  aprobado: (a) => a.estado === "adelante",
  caido: (a) => a.estado === "fracaso",
};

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
      const autor = a.autor === DEL_GOBIERNO ? `Gobierno (${gobernante})` : proponente(a.autor);
      const propio = a.autor === DEL_GOBIERNO ? gobernante : autor;
      for (const p of votaron) if (p !== propio) anotar(barra(autor), p);
    } else if (CUENTA[pregunta](a)) {
      for (const p of votaron) if (pregunta !== "gobierno" || p !== gobernante) anotar(barra(p), p);
    }
  }
  // En lo rechazado interesa quién se opuso; en el resto, quién apoyó.
  const lado = pregunta === "caido" ? "contra" : "favor";
  return [...barras.values()].sort((a, b) => b[lado] / b.total - a[lado] / a.total || b.total - a.total);
}
