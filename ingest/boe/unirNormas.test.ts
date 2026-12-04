import assert from "node:assert/strict";
import { test } from "node:test";
import type { Norma } from "../../src/shared/types.ts";
import { unirNormas } from "./unirNormas.ts";

const norma = (id: string, publicacion: string) => ({ id, publicacion, rango: "Ley", numero: "6/1980" }) as Norma;

test("de una norma repetida en los sumarios se queda la primera, y nunca pisa a la consolidada", () => {
  assert.deepEqual(unirNormas([], [norma("b", "1980-06-09"), norma("a", "1980-03-06")]).map((n) => n.id), ["a"]);
  assert.deepEqual(unirNormas([norma("c", "1980-03-06")], [norma("a", "1980-06-09")]).map((n) => n.id), ["c"]);
});
