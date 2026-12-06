import assert from "node:assert/strict";
import { test } from "node:test";
import { MANDATOS } from "../gobiernos.ts";
import { huecos } from "./huecos.ts";

const mandato = (id: string) => MANDATOS.find((m) => m.id === id)!;

test("el mandato de 2018 tiene dos tramos con las Cortes disueltas en 2019", () => {
  const h = huecos(mandato("sanchez-2018"), "2026-12-06");
  assert.deepEqual(h.map((x) => [x.desde, x.hasta]), [["2019-03-05", "2019-05-21"], ["2019-09-24", "2019-12-03"]]);
  assert.ok(h.every((x) => x.izquierda >= 0 && x.izquierda + x.ancho <= 1.0001));
});

test("el tramo disuelto de hoy acaba donde acaba la barra", () => {
  const [h] = huecos(mandato("sanchez-2023"), "2026-12-06");
  assert.equal(h!.desde, "2026-10-06");
  assert.equal(h!.izquierda, 0);
});

test("un mandato sin elecciones convocadas no tiene huecos", () => {
  assert.deepEqual(huecos(mandato("gonzalez-1993"), "2026-12-06"), []);
});
