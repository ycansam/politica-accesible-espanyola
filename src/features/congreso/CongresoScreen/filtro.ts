import type { Asunto, Estado } from "../../../shared/services/asuntos.ts";

export type Filtro = Estado | "decididas" | "todas";

export const coincide = (filtro: Filtro, estado: Estado): boolean =>
  filtro === "todas" || filtro === estado || (filtro === "decididas" && (estado === "adelante" || estado === "fracaso"));

/** ¿Se sabe qué votó cada partido? Si nadie se opuso, también se sabe. */
export const tieneDesglose = ({ reparto }: Asunto): boolean => !!reparto && (reparto.asentimiento || reparto.grupos.length > 0);
