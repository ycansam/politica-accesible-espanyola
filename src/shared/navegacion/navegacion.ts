import { useSyncExternalStore } from "react";
import { rutaDeFicha, type TipoFicha } from "../services/enlaces.ts";

const BASE = import.meta.env.BASE_URL;
const CAMBIO = "rutacambiada";

/** Lo que se recuerda al abrir una ficha desde dentro de la web: la pantalla en la que se estaba. */
interface Estado { desde?: string }

export const direccion = (ruta: string): string => `${BASE}${ruta}`;
export const rutaActual = (): string => location.pathname.slice(BASE.length).replace(/\/$/, "");
/** Los filtros de la dirección, sin «?», siempre escritos igual para poder compararlos. */
export const consultaActual = (): string => new URLSearchParams(location.search).toString();
export const estadoActual = (): Estado => (history.state as Estado | null) ?? {};

const avisar = () => window.dispatchEvent(new Event(CAMBIO));

export function navegar(ruta: string, estado: Estado = {}, sustituir = false): void {
  history[sustituir ? "replaceState" : "pushState"](estado, "", direccion(ruta));
  avisar();
}

/** Cambia los filtros de la dirección sin añadir un paso al historial. */
export function ponerConsulta(consulta: string): void {
  history.replaceState(history.state, "", `${location.pathname}${consulta && `?${consulta}`}`);
  avisar();
}

export function abrirFicha(tipo: TipoFicha, id: string): void {
  const desde = estadoActual().desde ?? rutaActual();
  navegar(rutaDeFicha(tipo, id, desde), { desde });
}

/** Si se abrió desde la web se vuelve atrás; si se llegó por un enlace, queda la lista. */
export function cerrarFicha(pantalla: string): void {
  if (estadoActual().desde !== undefined) history.back();
  else navegar(pantalla, {}, true);
}

const suscribir = (avisame: () => void) => {
  window.addEventListener("popstate", avisame);
  window.addEventListener(CAMBIO, avisame);
  return () => {
    window.removeEventListener("popstate", avisame);
    window.removeEventListener(CAMBIO, avisame);
  };
};

export const useConsulta = (): string => useSyncExternalStore(suscribir, consultaActual);
export const useRuta = (): string => useSyncExternalStore(suscribir, rutaActual);
