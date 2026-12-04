import { useState } from "react";
import { escanos, ordenarGrupos } from "../services/hemiciclo.ts";
import { esEnmiendaContraLaLey, posturaDeGrupo, totalesPorBando } from "../services/posturas.ts";
import type { Votacion } from "../types.ts";

export function useVotoDetalle(votacion: Votacion) {
  const [modo, setModo] = useState<"partido" | "voto">("partido");
  const [resaltado, setResaltado] = useState<string | null>(null);
  const contraria = esEnmiendaContraLaLey(votacion.titulo);
  return {
    modo, setModo, resaltado, contraria,
    totales: totalesPorBando(votacion),
    escanos: escanos(votacion.grupos),
    partidos: ordenarGrupos(votacion.grupos)
      .sort((a, b) => b.escanos - a.escanos)
      .map((g) => ({ ...g, postura: posturaDeGrupo(g, contraria) })),
    resaltar: (grupo: string) => setResaltado((actual) => (actual === grupo ? null : grupo)),
  };
}
