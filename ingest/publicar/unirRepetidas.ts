import type { Asunto } from "../../src/shared/services/asuntos.ts";
import { legislaturaDe } from "./aplicarResultados.ts";

const AUTOR = /\b(?:del|de los) (?:grupos? parlamentarios?|parlamento|asamblea|cortes|junta general)\b[^,]*,/i;

const nombre = (oficial: string) => oficial.replace(/\([^)]*\)/g, " ").replace(AUTOR, " ")
  .normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, " ").replace(/\borganica\b/g, " ").replace(/\s+/g, " ").trim();

const toma = (a: Asunto) => /toma en consideraci/i.test(a.decisiva.titulo);

/** Se queda la publicada; si no, la que salió bien en la votación y, a igualdad, la más reciente. */
const preferida = (a: Asunto, b: Asunto) => Number(!!b.boeUrl) - Number(!!a.boeUrl)
  || Number(!!b.reparto?.aprobada) - Number(!!a.reparto?.aprobada)
  || b.fecha.localeCompare(a.fecha);

/**
 * El mismo texto sale con nombres algo distintos según el trámite («del Grupo X,», un punto final).
 * Solo se unen si coinciden legislatura, nombre y resultado, y no hay indicios de que sean dos propuestas:
 * dos autores distintos, o dos tomas en consideración (cada propuesta tiene una sola).
 */
export function unirRepetidas(asuntos: Asunto[]): Asunto[] {
  const grupos = Map.groupBy(asuntos, (a) => `${legislaturaDe(a.fecha)}|${a.clase}|${a.estado}|${nombre(a.oficial)}`);
  const sobran = new Set<Asunto>();
  const autores = new Map<Asunto, string>();
  for (const iguales of grupos.values()) {
    if (iguales.length < 2) continue;
    const distintos = new Set(iguales.map((a) => a.oficial.match(AUTOR)?.[0]?.toLowerCase()).filter(Boolean));
    if (distintos.size > 1 || iguales.filter(toma).length > 1) continue;
    const [queda, ...resto] = [...iguales].sort(preferida);
    for (const a of resto) sobran.add(a);
    const autor = iguales.find((a) => a.oficial.match(AUTOR))?.autor;
    if (autor) autores.set(queda!, autor);
  }
  return asuntos.filter((a) => !sobran.has(a)).map((a) => (autores.has(a) ? { ...a, autor: autores.get(a)! } : a));
}
