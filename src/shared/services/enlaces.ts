/** Direcciones de la web, relativas a la raíz donde esté publicada: «congreso», «leyes/<id>»… */
export type TipoFicha = "ley" | "norma";
export interface Ficha { tipo: TipoFicha; id: string; pantalla: string }

/** Qué se abre en cada sección si la dirección no dice otra cosa. */
const PROPIA: Record<string, TipoFicha> = { congreso: "ley", leyes: "norma", calendario: "ley", gobiernos: "ley" };
const CASA: Record<TipoFicha, string> = { ley: "congreso", norma: "leyes" };

export function rutaDeFicha(tipo: TipoFicha, id: string, desde = ""): string {
  const pantalla = Object.hasOwn(PROPIA, desde) ? desde : CASA[tipo];
  return `${pantalla}/${PROPIA[pantalla] === tipo ? "" : `${tipo}/`}${encodeURIComponent(id)}`;
}

export function fichaDeRuta(ruta: string): Ficha | null {
  const antigua = ruta.match(/^(ley|norma)\/(.+)$/); // enlaces ya compartidos
  const nueva = ruta.match(/^(congreso|leyes|calendario|gobiernos)\/(?:(ley|norma)\/)?([^/]+)$/);
  if (!antigua && !nueva) return null;
  const tipo = (antigua ? antigua[1] : nueva![2] ?? PROPIA[nueva![1]!]) as TipoFicha;
  try {
    return { tipo, id: decodeURIComponent(antigua ? antigua[2]! : nueva![3]!), pantalla: antigua ? CASA[tipo] : nueva![1]! };
  } catch {
    return null; // enlace cortado al copiarlo
  }
}
