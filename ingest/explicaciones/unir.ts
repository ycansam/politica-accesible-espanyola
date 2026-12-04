/** `npm run explicaciones:unir`: comprueba los borradores y los añade a las explicaciones publicadas. */
import { noExplicaNada } from "./vacia.ts";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { explicaciones, trabajo } from "./rutas.ts";
import { validar, type Borrador } from "./validar.ts";

const leer = async (ruta: string) => JSON.parse(await readFile(ruta, "utf8"));
const borradores: Borrador[] = [];
for (const f of await readdir(join(trabajo, "salida"))) {
  await leer(join(trabajo, "salida", f)).then((b) => borradores.push(...b), (e: Error) => console.warn(`${f} ilegible: ${e.message}`));
}
const salida = await leer(explicaciones);
let hechas = 0;
let apartados = 0;
let descartados = 0;
for (const { n, id, soloTitulo, propuesta } of (await leer(join(trabajo, "lotes", "indice.json"))) as { n: string; id: string; soloTitulo?: boolean; propuesta?: boolean }[]) {
  const borrador = borradores.find((b) => b.n === n);
  if (!borrador?.que) continue;
  // Con solo el nombre no hay nada que citar: se publica qué proponía y ningún efecto.
  salida[id] = soloTitulo
    ? { que: noExplicaNada(borrador.que) ? "" : borrador.que, afecta: [], soloTitulo: true }
    : validar(borrador, await readFile(join(trabajo, "boe-textos", `${n}.txt`), "utf8"));
  hechas++;
  apartados += salida[id].afecta.length;
  if (propuesta) Object.assign(salida[id], { propuesta: true });
  descartados += soloTitulo ? 0 : (borrador.afecta?.length ?? 0) - salida[id].afecta.length;
}
await writeFile(explicaciones, JSON.stringify(salida, null, 1));
console.log(`${hechas} fichas añadidas, ${apartados} apartados, ${descartados} descartados sin cita literal`);
