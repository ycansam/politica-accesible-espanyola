import { readFile, rename, writeFile } from "node:fs/promises";
import type { Norma } from "../../src/shared/types.ts";
import { normasDelSumario } from "./normasDelSumario.ts";
import { unirNormas } from "./unirNormas.ts";

/**
 * La API de legislación consolidada no trae todo lo publicado (faltan muchas leyes que solo cambian otra).
 * Los sumarios diarios sí. Lo ya leído se guarda en `cache`, que va en el repositorio.
 */
const DESDE = "1979-01-01";
const REPASO = 7; // días ya leídos que se vuelven a mirar
const A_LA_VEZ = 6;
const TANDA = 360; // cada cuántos días se guarda, para poder reanudar

const dia = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const UN_DIA = 86_400_000;

async function leerDia(fecha: string): Promise<Norma[]> {
  for (let intento = 1; ; intento++) {
    try {
      const res = await fetch(`https://www.boe.es/datosabiertos/api/boe/sumario/${fecha.replaceAll("-", "")}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(60_000) });
      if (res.status === 404) return [];
      if (!res.ok) throw new Error(`BOE respondió ${res.status} el ${fecha}`);
      return normasDelSumario(await res.json(), fecha);
    } catch (error) {
      if (intento >= 4) {
        // Algún sumario antiguo falla siempre en el BOE: se avisa y se sigue. Uno reciente sí detiene la actualización.
        if (Date.now() - Date.parse(fecha) < 60 * UN_DIA) throw error;
        console.warn(`BOE: no se pudo leer el ${fecha}`);
        return [];
      }
      await new Promise((r) => setTimeout(r, 2000 * intento));
    }
  }
}

export async function completarNormas(consolidadas: Norma[], cache: string, hoy: string): Promise<Norma[]> {
  const guardado = JSON.parse(await readFile(cache, "utf8").catch(() => `{"hasta":null,"normas":[]}`)) as { hasta: string | null; normas: Norma[] };
  const leidas = new Map(guardado.normas.map((n) => [n.id, n]));
  const primero = guardado.hasta ? Date.parse(guardado.hasta) - REPASO * UN_DIA : Date.parse(DESDE);
  const dias: string[] = [];
  for (let t = primero; t <= Date.parse(hoy); t += UN_DIA) dias.push(dia(t));

  for (let i = 0; i < dias.length; i += TANDA) {
    const tanda = dias.slice(i, i + TANDA);
    for (let j = 0; j < tanda.length; j += A_LA_VEZ) {
      for (const n of (await Promise.all(tanda.slice(j, j + A_LA_VEZ).map(leerDia))).flat()) leidas.set(n.id, n);
    }
    const normas = [...leidas.values()].sort((a, b) => a.publicacion.localeCompare(b.publicacion) || a.id.localeCompare(b.id));
    await writeFile(`${cache}.tmp`, JSON.stringify({ hasta: tanda.at(-1), normas }));
    await rename(`${cache}.tmp`, cache);
    if (dias.length > TANDA) console.log(`BOE: leído hasta ${tanda.at(-1)}, ${normas.length} normas`);
  }

  return unirNormas(consolidadas, [...leidas.values()]);
}
