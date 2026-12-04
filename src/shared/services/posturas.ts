import type { GrupoVoto, Sentido, Votacion } from "../types.ts";

export type Bando = "apoya" | "rechaza" | "abstiene" | "ausente";

export const BANDOS: Record<Bando, string> = { apoya: "A favor", rechaza: "En contra", abstiene: "Se abstuvo", ausente: "No votó" };

/** En una enmienda contra la ley entera, votar «sí» es estar en contra de la ley. */
export function bandoDe(voto: Sentido, contraria: boolean): Bando {
  if (voto === "abstencion") return "abstiene";
  if (voto === "noVota") return "ausente";
  return (voto === "si") !== contraria ? "apoya" : "rechaza";
}

/** Se votan retoques del Senado: las cifras no dicen quién apoya la ley entera. */
export const esVotoDeCambiosDelSenado = (titulo: string): boolean => /enmiendas del senado/i.test(titulo);

export const esEnmiendaContraLaLey = (titulo: string): boolean => /debates? de totalidad/i.test(titulo);

/** Lo que votó la mayoría del grupo. */
export function votoMayoritario(g: GrupoVoto): Sentido {
  return (["si", "no", "abstencion", "noVota"] as const).reduce<Sentido>((a, b) => (g[b] > g[a] ? b : a), "si");
}

export function totalesPorBando(v: Votacion): Record<Bando, number> {
  const contraria = esEnmiendaContraLaLey(v.titulo);
  const total: Record<Bando, number> = { apoya: 0, rechaza: 0, abstiene: 0, ausente: 0 };
  for (const voto of ["si", "no", "abstencion", "noVota"] as const) total[bandoDe(voto, contraria)] += v.totales[voto];
  return total;
}

/** «Dividido» si la opción mayoritaria no reúne el 75 % de quienes votaron. */
export function posturaDeGrupo(g: GrupoVoto, contraria: boolean): Bando | "dividido" {
  const emitidos = g.si + g.no + g.abstencion;
  if (!emitidos) return "ausente";
  const mayor = votoMayoritario({ ...g, noVota: 0 });
  return g[mayor] / emitidos >= 0.75 ? bandoDe(mayor, contraria) : "dividido";
}
