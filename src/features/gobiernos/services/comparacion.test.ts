import assert from "node:assert/strict";
import { test } from "node:test";
import { comparar } from "./comparacion.ts";

test("sin votos por partido no hay barras", () => {
  const sinReparto = { autor: "La presentó el Gobierno", estado: "adelante", reparto: null } as never;
  assert.deepEqual(comparar([sinReparto], "gobierno", "PSOE"), []);
  assert.deepEqual(comparar([sinReparto], "recibido", "PSOE"), []);
});
