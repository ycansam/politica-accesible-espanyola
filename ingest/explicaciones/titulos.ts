/** Fichas sin texto en el BOE: se reparten sus nombres oficiales para explicar qué proponían. */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Asunto } from "../../src/shared/services/asuntos.ts";
import { asuntosPublicados, explicaciones, trabajo } from "./rutas.ts";

const LOTES = 5;
const hechas = JSON.parse(await readFile(explicaciones, "utf8")) as Record<string, unknown>;
const pendientes = (JSON.parse(await readFile(asuntosPublicados, "utf8")) as Asunto[]).filter((a) => !a.boeUrl && !(a.id in hechas));
const filas = pendientes.map((a, i) => ({ n: String(i + 1).padStart(3, "0"), id: a.id, nombre: a.oficial, soloTitulo: true }));

for (const carpeta of ["lotes", "salida"]) await mkdir(join(trabajo, carpeta), { recursive: true });
await writeFile(join(trabajo, "lotes", "indice.json"), JSON.stringify(filas));
const porLote = Math.ceil(filas.length / LOTES);
for (let i = 0; i < LOTES; i++) {
  const texto = filas.slice(i * porLote, (i + 1) * porLote).map((f) => `${f.n} | ${f.nombre.replace(/\s+/g, " ")}`).join("\n");
  await writeFile(join(trabajo, "lotes", `titulos${i + 1}.txt`), texto);
}
console.log(`${filas.length} fichas sin texto, en ${LOTES} listas en ${join(trabajo, "lotes")}`);
