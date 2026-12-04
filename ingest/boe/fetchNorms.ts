import type { Norma } from "../../src/shared/types.ts";
import { normalizeNorm, type BoeItem } from "./normalizeNorm.ts";

const API = "https://www.boe.es/datosabiertos/api/legislacion-consolidada";
const PAGE = 10000; // máximo que devuelve la API por petición

export async function fetchNorms(): Promise<Norma[]> {
  const norms: Norma[] = [];
  for (let offset = 0; ; offset += PAGE) {
    const res = await fetch(`${API}?offset=${offset}&limit=-1`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(180_000),
    });
    if (!res.ok) throw new Error(`BOE respondió ${res.status}`);
    const body = (await res.json()) as { data?: BoeItem[] | "" };
    const items = body.data || [];
    for (const item of items) {
      const norm = normalizeNorm(item);
      if (norm) norms.push(norm);
    }
    if (items.length < PAGE) break;
  }
  if (!norms.length) throw new Error("El BOE no devolvió normas; se conserva el dataset anterior");
  return norms.sort((a, b) => b.publicacion.localeCompare(a.publicacion) || b.id.localeCompare(a.id));
}
