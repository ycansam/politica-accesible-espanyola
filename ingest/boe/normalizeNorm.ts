import type { Norma, Rango } from "../../src/shared/types.ts";

const RANGOS: Record<string, Rango> = {
  "1070": "Constitución", "1290": "Ley Orgánica", "1300": "Ley",
  "1310": "Real Decreto Legislativo", "1320": "Real Decreto-ley", "1340": "Real Decreto",
};
const AMBITO_ESTATAL = "1";

export interface BoeItem {
  identificador: string;
  titulo: string;
  numero_oficial?: string;
  fecha_disposicion?: string;
  fecha_publicacion: string;
  fecha_vigencia?: string;
  url_html_consolidada: string;
  ambito: { codigo: string };
  rango: { codigo: string };
}

export function isoDate(compact: string | undefined): string | null {
  const m = compact?.match(/^(\d{4})(\d{2})(\d{2})$/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

/** Devuelve null para normas autonómicas o de un rango que no se muestra. */
export function normalizeNorm(item: BoeItem): Norma | null {
  const rango = RANGOS[item.rango.codigo];
  const publicacion = isoDate(item.fecha_publicacion);
  if (!rango || !publicacion || item.ambito.codigo !== AMBITO_ESTATAL) return null;
  return {
    id: item.identificador,
    rango,
    titulo: item.titulo,
    numero: item.numero_oficial ?? "",
    disposicion: isoDate(item.fecha_disposicion) ?? publicacion,
    publicacion,
    vigencia: isoDate(item.fecha_vigencia),
    url: item.url_html_consolidada,
  };
}
