import type { Mandato } from "../gobiernos.ts";
import { SIN_CORTES } from "../services/legislaturas.ts";
import { mesAnio } from "./mesAnio.ts";

const ms = (fecha: string) => Date.parse(fecha);

export interface Hueco {
  desde: string;
  hasta: string;
  /** Dónde empieza y cuánto ocupa dentro de la barra del mandato (0–1), que va de lo más nuevo (izquierda) a lo más antiguo. */
  izquierda: number;
  ancho: number;
}

/** Tramos de un mandato con las Cortes disueltas (elecciones convocadas, sin Pleno). */
export function huecos(m: Mandato, hoy: string): Hueco[] {
  const fin = m.hasta ?? hoy;
  const total = ms(fin) - ms(m.desde);
  if (total <= 0) return [];
  return SIN_CORTES.flatMap(([desde, hasta]) => {
    const a = desde > m.desde ? desde : m.desde;
    const b = hasta < fin ? hasta : fin;
    return a < b ? [{ desde: a, hasta: b, izquierda: (ms(fin) - ms(b)) / total, ancho: (ms(b) - ms(a)) / total }] : [];
  });
}

/** «De 03.2019 a 05.2019», para decirlo con palabras. */
export const textoHueco = (h: Hueco, hoy: string): string => `${mesAnio(h.desde)} – ${h.hasta > hoy ? "hoy" : mesAnio(h.hasta)}`;
