import type { Asunto } from "../../src/shared/services/asuntos.ts";
import type { Ficha } from "../../src/shared/types.ts";
import type { Iniciativa } from "../escrutinio/readIniciativas.ts";
import { legislaturaDe, palabras, parecido } from "./aplicarResultados.ts";

const OFICIAL = /^https:\/\/www\.(congreso|senado)\.es\//;
const isoDe = (f: string) => f.split("/").reverse().join("-");

/** «Pleno\nAprobación\ndesde 20/06/2024 hasta 27/06/2024» repetido → pasos. */
export function leerPasos(texto: string): Ficha["pasos"] {
  const lineas = texto.split("\n").map((l) => l.trim()).filter(Boolean);
  return lineas.flatMap((linea, i) => {
    const fechas = linea.match(/^desde (\d{2}\/\d{2}\/\d{4})(?: hasta (\d{2}\/\d{2}\/\d{4}))?/);
    if (!fechas) return [];
    const fase = lineas[i - 1] ?? "";
    // «Senado» y «Concluido» van sin una línea previa que diga dónde.
    const solo = /^(Senado|Concluido)/.test(fase);
    return [{ donde: solo ? "" : lineas[i - 2] ?? "", fase, desde: isoDe(fechas[1]!), hasta: fechas[2] ? isoDe(fechas[2]) : null }];
  });
}

function fichaDe(i: Iniciativa): Ficha {
  const extra = JSON.parse(i.extra ?? "{}") as Record<string, string | undefined>;
  const urls = (extra.ENLACESBOCG ?? "").split(/\s+/).filter((u) => OFICIAL.test(u));
  return {
    expediente: i.expediente!,
    presentada: i.presentada ?? null,
    comision: extra.COMISIONCOMPETENTE ?? null,
    pasos: leerPasos(extra.TRAMITACIONSEGUIDA ?? ""),
    documentos: [...new Set(urls)].map((url) => ({ url, camara: url.includes("/SEN/") || url.includes("senado.es") ? "Senado" : "Congreso" })),
  };
}

/** Ficha de cada ley, solo cuando un único expediente de su legislatura casa con su nombre. */
export function crearFichas(asuntos: Asunto[], iniciativas: Iniciativa[]): Record<string, Ficha> {
  const porLegislatura = Map.groupBy(iniciativas.filter((i) => i.expediente).map((i) => ({ i, palabras: palabras(i.titulo) })), (x) => x.i.legislatura);
  return Object.fromEntries(asuntos.flatMap((a) => {
    if (a.clase !== "Ley") return [];
    const propias = palabras(a.oficial);
    const notas = (porLegislatura.get(legislaturaDe(a.fecha) ?? 0) ?? []).map((x) => ({ i: x.i, nota: parecido(propias, x.palabras) }));
    const mejor = Math.max(0.8, ...notas.map((n) => n.nota));
    const iguales = notas.filter((n) => n.nota === mejor);
    return iguales.length === 1 ? [[a.id, fichaDe(iguales[0]!.i)]] : [];
  }));
}
