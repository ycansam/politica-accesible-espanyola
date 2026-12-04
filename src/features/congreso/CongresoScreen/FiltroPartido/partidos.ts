import type { Asunto } from "../../../../shared/services/asuntos.ts";
import { ladosDe } from "../../../../shared/services/protagonistas.ts";

export type Sentido = "todo" | "favor" | "contra";

/** Partidos que aparecen en alguna ley, los que más primero. */
export function partidosDe(asuntos: Asunto[]): string[] {
  const veces = new Map<string, number>();
  for (const a of asuntos) {
    const { favor, contra } = ladosDe(a);
    for (const p of [...favor, ...contra]) veces.set(p, (veces.get(p) ?? 0) + 1);
  }
  return [...veces].filter(([p]) => p !== "Sin grupo").sort((a, b) => b[1] - a[1]).map(([p]) => p);
}

export function votoDePartido(asunto: Asunto, partido: string, sentido: Sentido): boolean {
  if (!partido) return true;
  const lados = ladosDe(asunto);
  return sentido === "todo" ? lados.favor.includes(partido) || lados.contra.includes(partido) : lados[sentido].includes(partido);
}
