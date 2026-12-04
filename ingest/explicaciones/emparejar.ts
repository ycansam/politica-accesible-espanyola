/** Une cada ficha sin texto del BOE con el boletín del Congreso que publicó su propuesta. */
import { readFile, writeFile } from "node:fs/promises";
import type { Asunto } from "../../src/shared/services/asuntos.ts";
import { asuntosPublicados, propuestas } from "./rutas.ts";

interface Iniciativa { o: string; e: string; b: string | null }

const clave = (nombre: string): string => nombre
  .normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
  .replace(/\([^)]*\)/g, " ")
  .replace(/\bdel? (grupos? parlamentarios?|parlamento|asamblea|cortes|junta general)\b[^,]*,/g, " ")
  .replace(/\ba peticion del .*$/, " ")
  .replace(/^\s*(proposicion|proyecto)( de reforma)?( de)? (ley)?( organica)?/, "")
  .replace(/[^a-z0-9]+/g, " ")
  .replace(/^ *(organica )?(de |por la que |para )?/, "")
  .trim();

const iniciativas = JSON.parse(await readFile(`${propuestas}/iniciativas.json`, "utf8")) as Iniciativa[];
const porNombre = new Map<string, Iniciativa>();
for (const i of iniciativas) if (i.b) porNombre.set(clave(i.o), i);

const asuntos = (JSON.parse(await readFile(asuntosPublicados, "utf8")) as Asunto[]).filter((a) => !a.boeUrl && a.fecha >= "2023-08-17");
const filas = asuntos.flatMap((a) => {
  const pdf = porNombre.get(clave(a.oficial))?.b?.match(/\/public_oficiales\/[^\s#]+\.PDF/i)?.[0];
  return pdf ? [{ id: a.id, nombre: a.oficial, pdf }] : [];
});
await writeFile(`${propuestas}/indice.json`, JSON.stringify(filas.map((f, i) => ({ n: String(i + 1).padStart(3, "0"), ...f }))));
console.log(`${filas.length} de ${asuntos.length} fichas con boletín`);
