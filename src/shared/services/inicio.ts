import type { Asunto } from "./asuntos.ts";
import { ponerCodigos } from "./codigos.ts";

/** Lo justo para pintar la portada sin descargar todos los datos. */
export interface Inicio {
  actualizado: string;
  normas: number;
  asuntos: number;
  adelante: number;
  ultimas: Asunto[];
  pendientes: Asunto[];
}

const CUANTAS = 3;

export function resumenDeInicio(normas: number, sinCodigo: Asunto[], actualizado: string): Inicio {
  const asuntos = ponerCodigos(sinCodigo);
  const de = (estado: Asunto["estado"]) => asuntos.filter((a) => a.estado === estado);
  return { actualizado, normas, asuntos: asuntos.length, adelante: de("adelante").length, ultimas: de("adelante").slice(0, CUANTAS), pendientes: de("debate").slice(0, CUANTAS) };
}
