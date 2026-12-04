import { estadoActual, useRuta } from "../shared/navegacion/navegacion.ts";
import { fichaDeRuta } from "../shared/services/enlaces.ts";
import { SCREENS, type ScreenName } from "./screens.tsx";

const esPantalla = (nombre: string): nombre is ScreenName => Object.hasOwn(SCREENS, nombre);

/** La pantalla y, si la dirección apunta a una ficha, cuál. */
export function useScreen() {
  const ruta = useRuta();
  const ficha = fichaDeRuta(ruta);
  const nombre = ficha ? estadoActual().desde ?? (ficha.tipo === "ley" ? "congreso" : "leyes") : ruta;
  const screen: ScreenName = esPantalla(nombre) ? nombre : "inicio";
  return { screen, ficha };
}
