import { unirRepetidas } from "./unirRepetidas.ts";
import { construirAsuntos, type Asunto } from "../../src/shared/services/asuntos.ts";
import type { Ficha, Norma, Votacion } from "../../src/shared/types.ts";
import { crearFichas } from "./fichas.ts";
import type { Iniciativa } from "../escrutinio/readIniciativas.ts";
import { aplicarResueltas } from "./aplicarResueltas.ts";
import { aplicarResultados } from "./aplicarResultados.ts";
import { enlazarBoe } from "./enlazarBoe.ts";

export interface VotosPublicados {
  /** Resumen por ley: lo único que necesitan las listas. */
  asuntos: Asunto[];
  /** Detalle por año, para pedirlo solo al abrir un día del calendario. */
  porAnio: Map<string, Votacion[]>;
  diasVotacion: string[];
  fichas: Record<string, Ficha>;
}

export function partirVotos(votaciones: Votacion[], normas: Norma[], iniciativas: Iniciativa[] = []): VotosPublicados {
  const asuntos = unirRepetidas(aplicarResueltas(aplicarResultados(enlazarBoe(construirAsuntos(votaciones), normas), iniciativas)));
  return {
    asuntos,
    fichas: crearFichas(asuntos, iniciativas),
    porAnio: Map.groupBy(votaciones, (v) => v.fecha.slice(0, 4)),
    diasVotacion: [...new Set(votaciones.map((v) => v.fecha))].sort(),
  };
}
