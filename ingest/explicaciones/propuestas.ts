/** Saca el texto de los boletines descargados (cabecera JSON + los PDF seguidos) para explicarlos. */
import { execFileSync } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { propuestas } from "./rutas.ts";

const LARGO = 8_000;
const todo = await readFile(join(propuestas, "boletines.bin"));
const corte = todo.indexOf(10);
const { pdf, res } = JSON.parse(todo.subarray(0, corte).toString("utf8")) as { pdf: [string, number][]; res: unknown[] };
await writeFile(join(propuestas, "registro.json"), JSON.stringify(res));

for (const carpeta of ["pdf", "boe-textos", "lotes", "salida"]) {
  await rm(join(propuestas, carpeta), { recursive: true, force: true });
  await mkdir(join(propuestas, carpeta), { recursive: true });
}
let desde = corte + 1;
for (const [numero, bytes] of pdf) {
  await writeFile(join(propuestas, "pdf", `${numero}.pdf`), todo.subarray(desde, desde + bytes));
  desde += bytes;
}

const indice = JSON.parse(await readFile(join(propuestas, "indice.json"), "utf8")) as { n: string; id: string; pdf: string }[];
const filas = [];
for (const fila of indice) {
  const numero = fila.pdf.match(/BOCG-15-([AB]-[\w-]+)\.PDF/i)?.[1];
  if (!numero || !pdf.some(([n]) => n === numero)) continue;
  const texto = execFileSync("pdftotext", ["-enc", "UTF-8", join(propuestas, "pdf", `${numero}.pdf`), "-"], { maxBuffer: 50_000_000 }).toString("utf8");
  // Lo que explica la propuesta empieza en su exposición de motivos; antes solo hay trámite.
  const motivos = texto.search(/exposici[oó]n de motivos/i);
  await writeFile(join(propuestas, "boe-textos", `${fila.n}.txt`), texto.slice(Math.max(0, motivos), Math.max(0, motivos) + LARGO));
  filas.push({ n: fila.n, id: fila.id, propuesta: true });
}
await writeFile(join(propuestas, "lotes", "indice.json"), JSON.stringify(filas));
console.log(`${filas.length} textos, de ${filas[0]?.n} a ${filas.at(-1)?.n}`);
