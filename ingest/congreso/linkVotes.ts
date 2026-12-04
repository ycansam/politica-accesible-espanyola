import type { Norma, Rango, Votacion } from "../../src/shared/types.ts";

const CITA = /(Real Decreto[- ]ley|Real Decreto Legislativo)\s+(\d+\/\d{4})/i;
const CITABLES: Rango[] = ["Real Decreto-ley", "Real Decreto Legislativo"];

const key = (rango: string, numero: string) => `${rango.toLowerCase().replace("decreto ley", "decreto-ley")} ${numero}`;

/** Enlaza solo cuando el expediente cita el número oficial: evita emparejamientos inventados. */
export function linkVotes(votes: Votacion[], norms: Norma[]): Votacion[] {
  const byNumber = new Map(norms.filter((n) => CITABLES.includes(n.rango)).map((n) => [key(n.rango, n.numero), n.id]));
  return votes.map((v) => {
    const m = `${v.expediente} ${v.titulo}`.match(CITA);
    return { ...v, normaId: m ? (byNumber.get(key(m[1]!, m[2]!)) ?? null) : null };
  });
}
