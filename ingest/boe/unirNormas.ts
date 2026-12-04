import type { Norma } from "../../src/shared/types.ts";

const clave = (n: Norma) => `${n.rango}|${n.numero}`;

/**
 * Añade a las consolidadas lo que solo está en los sumarios. El BOE repite algunas normas
 * («Conclusión», reimpresiones): de cada número se queda la primera publicación.
 */
export function unirNormas(consolidadas: Norma[], sumarios: Norma[]): Norma[] {
  const ids = new Set(consolidadas.map((n) => n.id));
  const numeros = new Set(consolidadas.filter((n) => n.numero).map(clave));
  const extra: Norma[] = [];
  for (const n of [...sumarios].sort((a, b) => a.publicacion.localeCompare(b.publicacion) || a.id.localeCompare(b.id))) {
    if (ids.has(n.id) || numeros.has(clave(n))) continue;
    numeros.add(clave(n));
    extra.push(n);
  }
  return [...consolidadas, ...extra].sort((a, b) => b.publicacion.localeCompare(a.publicacion) || b.id.localeCompare(a.id));
}
