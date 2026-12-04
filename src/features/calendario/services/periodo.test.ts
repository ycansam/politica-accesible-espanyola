import assert from "node:assert/strict";
import { test } from "node:test";
import { desplazar, periodoDe, semanaDe } from "./periodo.ts";

test("se mueve por días, meses y años sin salirse del mes", () => {
  assert.equal(desplazar("2026-01-31", "dia", 1), "2026-02-01");
  assert.equal(desplazar("2026-01-31", "mes", 1), "2026-02-28");
  assert.equal(desplazar("2026-11-12", "anio", -1), "2025-11-12");
  assert.equal(periodoDe("2026-11-12", "mes"), "2026-11");
});

test("la semana empieza en lunes", () => {
  assert.deepEqual([semanaDe("2026-12-06")[0], semanaDe("2026-12-06")[6]], ["2026-11-30", "2026-12-06"]);
});
