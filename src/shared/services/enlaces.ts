/** Direcciones de la web, relativas a la raíz donde esté publicada: «congreso», «ley/<id>»… */
export type TipoFicha = "ley" | "norma";
export interface Ficha { tipo: TipoFicha; id: string }

export const rutaDeFicha = (tipo: TipoFicha, id: string): string => `${tipo}/${encodeURIComponent(id)}`;

export function fichaDeRuta(ruta: string): Ficha | null {
  const m = ruta.match(/^(ley|norma)\/(.+)$/);
  if (!m) return null;
  try {
    return { tipo: m[1] as TipoFicha, id: decodeURIComponent(m[2]!) };
  } catch {
    return null; // enlace cortado al copiarlo
  }
}
