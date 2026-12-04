import { readFile, writeFile } from "node:fs/promises";
import type { Asunto } from "../../src/shared/services/asuntos.ts";

const SUMARIO = "https://www.boe.es/datosabiertos/api/boe/sumario";
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIAS_PUBLICACION = 4; // un decreto sale en el BOE el mismo día o muy poco después de aprobarse

export interface Cita {
  numero: string;
  fecha: string;
}

/** «Real Decreto-ley 23/2026, de 8 de septiembre, …» → número y fecha de aprobación. */
export function citaDe(nombre: string): Cita | null {
  const m = nombre.match(/decreto[- ]ley\s+(\d+\/(\d{4})),\s*de\s+(\d{1,2})\s+de\s+(\p{L}+)/iu);
  const mes = m ? MESES.indexOf(m[4]!.toLowerCase()) : -1;
  return m && mes >= 0 ? { numero: m[1]!, fecha: new Date(Date.UTC(Number(m[2]), mes, Number(m[3]))).toISOString().slice(0, 10) } : null;
}

/** Recorre el sumario, cuya forma varía, buscando el decreto por el principio de su título. */
function buscar(nodo: unknown, numero: string): string | null {
  if (!nodo || typeof nodo !== "object") return null;
  const { identificador, titulo } = nodo as { identificador?: string; titulo?: string };
  if (identificador && titulo?.startsWith(`Real Decreto-ley ${numero},`)) return identificador;
  for (const hijo of Object.values(nodo)) {
    const hallado = buscar(hijo, numero);
    if (hallado) return hallado;
  }
  return null;
}

async function identificadorDe({ numero, fecha }: Cita): Promise<string | null> {
  for (let i = 0; i < DIAS_PUBLICACION; i++) {
    const dia = new Date(Date.parse(fecha) + i * 86_400_000).toISOString().slice(0, 10).replaceAll("-", "");
    const res = await fetch(`${SUMARIO}/${dia}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(60_000) });
    if (res.status === 404) continue; // ese día no hubo BOE
    if (!res.ok) throw new Error(`BOE respondió ${res.status}`);
    const hallado = buscar(await res.json(), numero);
    if (hallado) return hallado;
  }
  return null;
}

/**
 * Añade el enlace oficial a los decretos que no están en la legislación consolidada.
 * Lo encontrado se recuerda en `cache` para no volver a pedirlo.
 */
export async function enlazarDecretos(asuntos: Asunto[], cache: string): Promise<Asunto[]> {
  const sabidos = JSON.parse(await readFile(cache, "utf8").catch(() => "{}")) as Record<string, string>;
  const salida: Asunto[] = [];
  for (const a of asuntos) {
    const cita = a.boeUrl || a.clase === "Ley" ? null : citaDe(a.oficial);
    if (cita && !sabidos[cita.numero]) {
      const id = await identificadorDe(cita).catch((error: Error) => (console.warn(`${cita.numero}: ${error.message}`), null));
      if (id) sabidos[cita.numero] = id;
    }
    const id = cita ? sabidos[cita.numero] : undefined;
    salida.push(id ? { ...a, boeUrl: `https://www.boe.es/diario_boe/txt.php?id=${id}` } : a);
  }
  await writeFile(cache, JSON.stringify(sabidos));
  return salida;
}
