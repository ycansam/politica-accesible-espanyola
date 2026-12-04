import type { Meta, Norma } from "../types.ts";
import type { Asunto } from "./asuntos.ts";

export interface Dataset {
  normas: Norma[];
  meta: Meta;
  asuntos: Asunto[];
  asuntosPorNorma: Map<string, Asunto[]>;
}

/** Calcula una sola vez lo que varias pantallas necesitan. */
export function prepararDataset(normas: Norma[], asuntos: Asunto[], meta: Meta): Dataset {
  const asuntosPorNorma = Map.groupBy(asuntos.filter((a) => a.normaId), (a) => a.normaId!);
  return { normas, meta, asuntos, asuntosPorNorma };
}
