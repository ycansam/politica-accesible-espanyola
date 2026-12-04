import type { Asunto } from "./asuntos.ts";
import { grupoDe } from "./grupos.ts";
import { esEnmiendaContraLaLey, posturaDeGrupo, type Bando } from "./posturas.ts";

/** Grupos cuya mayoría estuvo en ese bando en la votación sobre la ley entera, de mayor a menor. */
export function gruposEn({ reparto }: Asunto, bando: Bando): string[] {
  if (!reparto) return [];
  const contraria = esEnmiendaContraLaLey(reparto.titulo);
  return [...reparto.grupos]
    .filter((g) => posturaDeGrupo(g, contraria) === bando)
    .sort((a, b) => b.escanos - a.escanos)
    .map((g) => g.grupo);
}

export interface Lados {
  favor: string[];
  contra: string[];
}

/** Nombres de los partidos a cada lado, según la mayoría de cada grupo. */
export function ladosDe(asunto: Asunto): Lados {
  const nombres = (bando: Bando) => gruposEn(asunto, bando).map((g) => grupoDe(g).nombre);
  return { favor: nombres("apoya"), contra: nombres("rechaza") };
}
