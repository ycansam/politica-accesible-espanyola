import { gobiernoDe, mandatoDe, MANDATOS, type Mandato } from "../../../shared/gobiernos.ts";
import type { Asunto } from "../../../shared/services/asuntos.ts";

export interface Etapa {
  mandato: Mandato;
  anios: string;
  votadas: number;
  aprobadas: number;
  rechazadas: number;
}

export const aniosDe = (m: Mandato): string => `${m.desde.slice(0, 4)} – ${m.hasta?.slice(0, 4) ?? "hoy"}`;

/** Cada etapa de gobierno con votaciones, de la más nueva a la más antigua. */
export function etapas(asuntos: Asunto[]): Etapa[] {
  return [...MANDATOS].reverse().flatMap((mandato) => {
    // Un decreto o una ley cuenta en la etapa en que se votó por última vez.
    const suyos = asuntos.filter((a) => mandatoDe(a.fecha).id === mandato.id && gobiernoDe(a.fecha).id === mandato.gobierno.id);
    if (!suyos.length) return [];
    const cuenta = (estado: Asunto["estado"]) => suyos.filter((a) => a.estado === estado).length;
    return [{ mandato, anios: aniosDe(mandato), votadas: suyos.length, aprobadas: cuenta("adelante"), rechazadas: cuenta("fracaso") }];
  });
}
