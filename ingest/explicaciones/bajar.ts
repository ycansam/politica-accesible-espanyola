/** `npm run explicaciones:textos`: baja el texto de las fichas que aún no tienen explicación. */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Asunto } from "../../src/shared/services/asuntos.ts";
import { asuntosPublicados, explicaciones, trabajo } from "./rutas.ts";
import { textoBoe } from "./textoBoe.ts";

const TANDA = 100;
const LARGO = 8_000; // el comienzo de la norma, donde explica qué cambia

const hechas = JSON.parse(await readFile(explicaciones, "utf8")) as Record<string, unknown>;
const pendientes = (JSON.parse(await readFile(asuntosPublicados, "utf8")) as Asunto[])
  .filter((a) => (a.estado === "adelante" || a.estado === "debate") && a.boeUrl && !(a.id in hechas))
  .sort((a, b) => b.fecha.localeCompare(a.fecha));

await rm(trabajo, { recursive: true, force: true });
for (const carpeta of ["boe-textos", "lotes", "salida"]) await mkdir(join(trabajo, carpeta), { recursive: true });

const indice: { n: string; id: string }[] = [];
for (const a of pendientes.slice(0, TANDA)) {
  const url = new URL(a.boeUrl!);
  if (url.hostname !== "www.boe.es") continue;
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  const texto = res.ok ? textoBoe(await res.text()) : null;
  if (!texto) {
    console.warn(`Sin texto: ${a.boeUrl}`);
    continue;
  }
  const n = String(indice.length + 1).padStart(3, "0");
  await writeFile(join(trabajo, "boe-textos", `${n}.txt`), `${a.titulo}\n${a.oficial}\n\n${texto.slice(0, LARGO)}`);
  indice.push({ n, id: a.id });
  await new Promise((r) => setTimeout(r, 300));
}
await writeFile(join(trabajo, "lotes", "indice.json"), JSON.stringify(indice));
console.log(`${indice.length} textos en ${trabajo}; quedan ${pendientes.length - indice.length} fichas más`);
