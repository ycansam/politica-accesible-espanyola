import assert from "node:assert/strict";
import { test } from "node:test";
import { asientos, escanos } from "./hemiciclo.ts";

test("pinta un asiento por diputado y agrupa de izquierda a derecha", () => {
  const grupos = [
    { grupo: "GP", escanos: 3, si: 0, no: 3, abstencion: 0, noVota: 0 },
    { grupo: "GS", escanos: 2, si: 2, no: 0, abstencion: 0, noVota: 0 },
  ];
  assert.deepEqual(escanos(grupos).map((e) => e.grupo), ["GS", "GS", "GP", "GP", "GP"]);
  assert.equal(asientos(350).length, 350);
});
