import type { Asunto } from "./asuntos.ts";
import { enDiputacionPermanente } from "./legislaturas.ts";

/** Explicación llana para las decisiones que no tomó todo el Congreso; null si no aplica. */
export function avisoSinPleno({ clase, estado, decisiva }: Asunto): string | null {
  if (clase === "Ley" || estado === "debate" || !enDiputacionPermanente(decisiva.fecha)) return null;
  return "No la votó todo el Congreso: estaba disuelto por las elecciones y decidió la Diputación Permanente, un grupo reducido de diputados.";
}
