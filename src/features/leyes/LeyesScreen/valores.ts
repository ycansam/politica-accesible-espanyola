import { TEMAS } from "../../../shared/services/temas.ts";

export interface Valores { filtro: string; texto: string; tema: string }
export const VACIOS: Valores = { filtro: "leyes", texto: "", tema: "" };
const TIPOS: readonly string[] = ["leyes", "urgentes", "decretos", "todo"];

/** Al buscar un texto se mira en todas las normas: quien busca no sabe si era ley o decreto. */
export const tipoDePartida = (texto: string): string => (texto.trim() ? "todo" : "leyes");

export function cambiar(v: Valores, cambio: Partial<Valores>): Valores {
  const nuevos = { ...v, ...cambio };
  return cambio.texto !== undefined && v.filtro === tipoDePartida(v.texto) ? { ...nuevos, filtro: tipoDePartida(nuevos.texto) } : nuevos;
}

export function leerValores(p: URLSearchParams): Valores {
  const texto = (p.get("q") ?? "").slice(0, 200);
  const tipo = p.get("tipo") ?? "";
  const tema = p.get("tema") ?? "";
  return { texto, filtro: TIPOS.includes(tipo) ? tipo : tipoDePartida(texto), tema: TEMAS.includes(tema) ? tema : "" };
}

export function escribirValores({ filtro, texto, tema }: Valores): string {
  const p = new URLSearchParams();
  if (texto) p.set("q", texto);
  if (filtro !== tipoDePartida(texto)) p.set("tipo", filtro);
  if (tema) p.set("tema", tema);
  return p.toString();
}
