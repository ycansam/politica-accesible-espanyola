import assert from "node:assert/strict";
import { test } from "node:test";
import { MANDATOS, mandatoDe } from "../gobiernos.ts";
import { avance } from "./avance.ts";

const dos = [...MANDATOS].reverse().slice(0, 2); // desde 2023 y 2020–2023

test("hoy está vacía y se llena hacia lo antiguo, un tramo por mandato", () => {
  assert.equal(avance("2026-01-01", dos, "2026-01-01"), 0);
  assert.equal(avance("2023-11-17", dos, "2026-01-01"), 0.5);
  assert.equal(avance("2020-01-08", dos, "2026-01-01"), 1);
  assert.equal(avance("2000-01-01", dos, "2026-01-01"), 1);
});

test("cada renovación abre un mandato nuevo", () => {
  assert.equal(mandatoDe("2019-05-01").id, "sanchez-2018");
  assert.equal(mandatoDe("2021-05-01").id, "sanchez-2020");
  assert.equal(mandatoDe("2024-05-01").id, "sanchez-2023");
});

test("todos los mandatos explican cómo se formaron", () => {
  assert.deepEqual(MANDATOS.filter((m) => !m.motivo).map((m) => m.id), []);
});
