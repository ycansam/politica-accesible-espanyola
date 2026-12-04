import type { Asunto } from "../services/asuntos.ts";
import { enDiputacionPermanente } from "../services/legislaturas.ts";
import { ESTADOS } from "./estados.ts";

type Marca = (typeof ESTADOS)[keyof typeof ESTADOS] | { icono: "documento"; texto: string; tono: "ley" | "urg" };

/** Los votos de estos pasos son previos: no aprueban nada. */
const PASO_PREVIO = /toma en consideraci|debates? de totalidad/i;

/**
 * «Aprobada» a secas solo si la votó el Pleno y no queda duda de que acabó siendo ley.
 * Lo demás se marca aparte para no confundir.
 */
export function etiquetaDe({ estado, clase, decisiva, boeUrl, explicacion }: Pick<Asunto, "estado" | "clase" | "decisiva" | "boeUrl" | "explicacion">): Marca {
  // Los decretos decididos con las Cortes disueltas no los votó el Congreso entero.
  if (clase !== "Ley" && (estado === "adelante" || estado === "fracaso") && enDiputacionPermanente(decisiva.fecha)) {
    return { icono: "documento", texto: estado === "adelante" ? "Aprobada sin el Pleno" : "Rechazada sin el Pleno", tono: "urg" };
  }
  if (estado !== "adelante" || clase !== "Ley") return ESTADOS[estado];
  if (PASO_PREVIO.test(decisiva.titulo)) return { icono: "documento", texto: "Aprobada sin voto final en el Pleno", tono: "ley" };
  if (!boeUrl && /Puede faltar el Senado/.test(explicacion)) return { icono: "documento", texto: "Aprobada solo en el Congreso", tono: "urg" };
  return ESTADOS.adelante;
}
