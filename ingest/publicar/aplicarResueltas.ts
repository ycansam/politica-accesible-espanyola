import type { Asunto } from "../../src/shared/services/asuntos.ts";
import resueltas from "./resueltas.json" with { type: "json" };

const EXPLICACION = {
  aprobada: "Aprobada, según el registro oficial del Congreso. No hay información suficiente sobre quién la apoyó en la votación final.",
  caducada: "Se quedó sin aprobar cuando terminó la legislatura, según el registro oficial del Congreso.",
};

/** Casos que el cruce automático no puede decidir, revisados a mano contra el registro (ver `fuente`). */
export function aplicarResueltas(asuntos: Asunto[]): Asunto[] {
  return asuntos.flatMap((a) => {
    const caso = resueltas.find((r) => r.fecha === a.fecha && a.oficial.startsWith(r.empieza));
    if (!caso || (a.estado !== "caducada" && caso.resultado !== "repetida")) return [a];
    if (caso.resultado === "repetida") return []; // ya consta como aprobada con su nombre definitivo
    if (caso.resultado === "aprobada") return [{ ...a, estado: "adelante" as const, explicacion: EXPLICACION.aprobada, reparto: null }];
    return [{ ...a, explicacion: EXPLICACION.caducada }];
  });
}
