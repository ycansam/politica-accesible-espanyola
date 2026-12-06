import type { Norma, Rango } from "../types.ts";

/** Traducción de la jerga legal a palabras de calle. */
export const TIPOS: Record<Rango, { nombre: string; explicacion: string }> = {
  "Constitución": { nombre: "Constitución", explicacion: "La norma más importante del país." },
  "Ley Orgánica": { nombre: "Ley orgánica", explicacion: "Trata derechos o instituciones clave y necesita mayoría absoluta." },
  "Ley": { nombre: "Ley", explicacion: "La aprueban el Congreso y el Senado." },
  "Real Decreto-ley": { nombre: "Decreto urgente", explicacion: "Lo aprueba el Gobierno por urgencia; el Congreso debe confirmarlo en 30 días." },
  "Real Decreto Legislativo": { nombre: "Texto refundido", explicacion: "El Gobierno ordena o unifica leyes por encargo de las Cortes." },
  "Real Decreto": { nombre: "Decreto del Gobierno", explicacion: "Lo aprueba el Gobierno para desarrollar o aplicar leyes." },
};

const ENCABEZADO = /^(Real Decreto Legislativo|Real Decreto-ley|Real Decreto|Ley Orgánica|Ley)\s+\d+\/\d{4},\s*de\s+\d{1,2}\s+de\s+\p{L}+,?\s*/iu;

/** Quita número y fecha del título oficial para dejar de qué trata. */
export function tituloSencillo(oficial: string): string {
  const corto = oficial.replace(ENCABEZADO, "").replace(/^por (el|la) que se\s+/i, "se ").replace(/^(de|sobre)\s+/i, "").replace(/\.$/, "").trim();
  return corto ? corto[0]!.toUpperCase() + corto.slice(1) : oficial;
}

export const ORDEN_RANGO: Rango[] = ["Constitución", "Ley Orgánica", "Ley", "Real Decreto-ley", "Real Decreto Legislativo", "Real Decreto"];

/** El título que se enseña de una norma: el revisado, o el oficial recortado. */
export const tituloDeNorma = (n: Pick<Norma, "titulo" | "sencillo">): string => n.sencillo ?? tituloSencillo(n.titulo);
