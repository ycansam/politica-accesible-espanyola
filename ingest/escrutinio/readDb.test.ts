import assert from "node:assert/strict";
import { test } from "node:test";
import type { Votacion } from "../../src/shared/types.ts";
import { completar } from "./readDb.ts";

const voto = (id: string, titulo: string) => ({ id, titulo, fecha: "2012-01-01", numero: 1 }) as Votacion;

test("la votación oficial manda sobre la externa y las demás se añaden", () => {
  const unidas = completar([voto("a", "oficial")], [voto("a", "externa"), voto("b", "externa")]);
  assert.deepEqual(unidas.map((v) => `${v.id}:${v.titulo}`).sort(), ["a:oficial", "b:externa"]);
});
