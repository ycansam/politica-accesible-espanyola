import type { Asunto } from "./asuntos.ts";
import { esEnmiendaContraLaLey } from "./posturas.ts";

/** En lo que no terminó, los votos son de un paso intermedio: hay que decir cuál. null si no aplica. */
export function pasoVotado({ estado, reparto }: Asunto): string | null {
  if ((estado !== "caducada" && estado !== "debate") || !reparto) return null;
  return esEnmiendaContraLaLey(reparto.titulo)
    ? "Votos sobre si tumbarla al empezar (no salió). Nunca hubo votación final."
    : "Votos solo para empezar a estudiarla. Nunca hubo votación final.";
}
