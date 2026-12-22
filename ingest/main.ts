import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { partirVotos } from "./publicar/votos.ts";
import type { Meta } from "../src/shared/types.ts";
import { completarNormas } from "./boe/completarNormas.ts";
import { completarDecretos, leerAnuncios } from "./boe/decretosRecientes.ts";
import { enlazarDecretos } from "./boe/buscarDecretos.ts";
import { fetchNorms } from "./boe/fetchNorms.ts";
import { linkVotes } from "./congreso/linkVotes.ts";
import { readVotes } from "./congreso/readVotes.ts";
import { completar, readEscrutinio } from "./escrutinio/readDb.ts";
import { resumenDeInicio } from "../src/shared/services/inicio.ts";
import { readIniciativas } from "./escrutinio/readIniciativas.ts";

const root = join(import.meta.dirname, "..");
const out = join(root, "public", "data");

/** Escritura atómica: la web nunca lee un archivo a medias. */
async function save(name: string, data: unknown): Promise<void> {
  const file = join(out, name);
  await writeFile(`${file}.tmp`, JSON.stringify(data));
  await rename(`${file}.tmp`, file);
}

const today = new Date().toISOString().slice(0, 10);
const norms = await completarNormas(await fetchNorms(), join(root, "data", "boe-sumarios.json"), today);
// Títulos sencillos revisados (id del BOE → título); las normas nuevas no tienen y usan el oficial recortado.
const sencillos = JSON.parse(await readFile(join(root, "data", "titulos-normas.json"), "utf8").catch(() => "{}")) as Record<string, string>;
for (const n of norms) if (sencillos[n.id]) n.sencillo = sencillos[n.id];
const votes = linkVotes(
  completar(await readVotes(join(root, "data", "congreso")), await readEscrutinio(join(root, "data", "escrutinio"))),
  norms,
);
const iniciativas = await readIniciativas(join(root, "data", "escrutinio"));
const { asuntos, porAnio, diasVotacion, fichas } = partirVotos(votes, norms, iniciativas);
const meta: Meta = {
  actualizado: new Date().toISOString(),
  ultimaPublicacion: norms.find((n) => n.publicacion <= today)?.publicacion ?? today,
  ultimaVotacion: votes[0]?.fecha ?? null,
  primeraVotacion: diasVotacion[0] ?? null,
  diasVotacion,
};
await mkdir(join(out, "votos"), { recursive: true });
await save("normas.json", norms);
const completos = completarDecretos(
  await enlazarDecretos(asuntos, join(root, "data", "boe-decretos.json")),
  await leerAnuncios(join(root, "data", "boe-anuncios.json"), today),
);
await save("asuntos.json", completos);
// Los días que solo constan en el BOE también se marcan en el calendario.
meta.diasVotacion = [...new Set([...meta.diasVotacion, ...completos.filter((a) => a.estado !== "debate").map((a) => a.fecha)])].sort();
meta.ultimaVotacion = meta.diasVotacion.at(-1) ?? null;
await save("fichas.json", fichas);
for (const [anio, delAnio] of porAnio) await save(`votos/${anio}.json`, delAnio);
await rm(join(out, "votaciones.json"), { force: true }); // formato anterior
await save("inicio.json", resumenDeInicio(norms.length, completos, meta.actualizado));
await save("meta.json", meta);
console.log(`${norms.length} normas (hasta ${meta.ultimaPublicacion}), ${votes.length} votaciones`);
