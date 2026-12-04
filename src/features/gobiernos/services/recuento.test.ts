import assert from "node:assert/strict";
import { test } from "node:test";
import type { Asunto } from "../../../shared/services/asuntos.ts";
import { anteElGobierno, anteUnPartido, delGobernante } from "./recuento.ts";

const grupo = (nombre: string, si: number, no: number) => ({ grupo: nombre, si, no, abstencion: 0, noVota: 0, escanos: si + no });
const asunto = (autor: string, titulo = "Dictámenes") =>
  ({ autor, reparto: { titulo, grupos: [grupo("GS", 120, 0), grupo("GVOX", 0, 33)] } }) as unknown as Asunto;

test("cuenta el voto de cada partido ante lo del Gobierno y el del gobernante ante los demás", () => {
  const [vox] = anteElGobierno([asunto("La presentó el Gobierno"), asunto("La presentó Vox")], "PSOE");
  assert.equal(vox!.total, 1);
  assert.equal(vox!.contra.length, 1);
  const [propuestas] = delGobernante([asunto("La presentó Vox"), asunto("La presentó el PSOE")], "PSOE");
  assert.deepEqual([propuestas!.nombre, propuestas!.total, propuestas!.favor.length], ["Vox", 1, 1]);
});

test("en una enmienda contra la ley entera, votar sí es estar en contra", () => {
  const [vox] = anteElGobierno([asunto("La presentó el Gobierno", "Debates de totalidad")], "PSOE");
  assert.equal(vox!.favor.length, 1);
});

test("ante lo que presenta un partido cuenta a los demás, no a él", () => {
  const filas = anteUnPartido([asunto("La presentó Vox"), asunto("La presentó el PSOE")], "Vox");
  assert.deepEqual(filas.map((f) => [f.nombre, f.total, f.favor.length]), [["PSOE", 1, 1]]);
});
