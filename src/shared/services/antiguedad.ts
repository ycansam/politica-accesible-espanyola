/** A partir de cuántos días sin actualizar se avisa. */
const MARGEN = 5;

/** Días que hace que no se actualizan los datos, si son bastantes para avisar; si no, null. */
export function diasDeRetraso(actualizado: string, ahora: number): number | null {
  const dias = Math.floor((ahora - Date.parse(actualizado)) / 86_400_000);
  return dias > MARGEN ? dias : null;
}
