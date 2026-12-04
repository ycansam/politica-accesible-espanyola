import type { Estado } from "../../../shared/services/asuntos.ts";

export type Filtro = Estado | "decididas" | "todas";

export const coincide = (filtro: Filtro, estado: Estado): boolean =>
  filtro === "todas" || filtro === estado || (filtro === "decididas" && (estado === "adelante" || estado === "fracaso"));
