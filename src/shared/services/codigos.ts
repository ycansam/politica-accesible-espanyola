import type { Asunto } from "./asuntos.ts";

const boeDe = (a: Asunto) => a.boeUrl?.match(/BOE-[A-Z]-\d+-\d+/)?.[0];

/** El identificador de cada asunto en las direcciones: el de su ley en el BOE y, si no lo tiene
    (o lo comparte con otro), el de su votación decisiva. Nunca el título. */
export function ponerCodigos(asuntos: Asunto[]): Asunto[] {
  const veces = new Map<string, number>();
  for (const a of asuntos) {
    const boe = boeDe(a);
    if (boe) veces.set(boe, (veces.get(boe) ?? 0) + 1);
  }
  return asuntos.map((a) => {
    const boe = boeDe(a);
    return { ...a, codigo: boe && veces.get(boe) === 1 ? boe : a.decisiva.id };
  });
}

export const codigoDe = (a: Asunto): string => a.codigo ?? a.decisiva.id;

/** Admite también la votación y el identificador antiguo, para no romper enlaces ya compartidos. */
export const buscarAsunto = (asuntos: Asunto[], id: string | null): Asunto | undefined =>
  id === null ? undefined : asuntos.find((a) => codigoDe(a) === id) ?? asuntos.find((a) => a.decisiva.id === id || a.reparto?.id === id || a.id === id);
