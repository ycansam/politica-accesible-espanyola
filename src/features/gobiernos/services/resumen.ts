import type { Asunto } from "../../../shared/services/asuntos.ts";
import { anteElGobierno, delGobernante, type Fila } from "./recuento.ts";

/** Valor del selector que no recorta a un solo partido. */
export const TODOS = "Todos";

export interface Resumen {
  cifras: { texto: string; valor: number }[];
  oposicion: Fila[];
  gobernante: Fila[];
}

export function resumir(asuntos: Asunto[], partido: string): Resumen {
  const cuenta = (estado: Asunto["estado"]) => asuntos.filter((a) => a.estado === estado).length;
  return {
    cifras: [
      { texto: "Tramitadas", valor: asuntos.length },
      { texto: "Aprobadas", valor: cuenta("adelante") },
      { texto: "Rechazadas", valor: cuenta("fracaso") },
      { texto: "Sin terminar", valor: cuenta("caducada") },
    ],
    oposicion: anteElGobierno(asuntos, partido),
    gobernante: delGobernante(asuntos, partido),
  };
}
