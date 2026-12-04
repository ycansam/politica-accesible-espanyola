import { fichaDeRuta, type TipoFicha } from "../services/enlaces.ts";
import { estadoActual, rutaActual } from "./navegacion.ts";

/** La ficha de ese tipo con la que se ha llegado desde fuera; la lista debe empezar por ella. */
export function idDelEnlace(tipo: TipoFicha): string | null {
  const ficha = fichaDeRuta(rutaActual());
  return estadoActual().desde === undefined && ficha?.tipo === tipo ? ficha.id : null;
}
