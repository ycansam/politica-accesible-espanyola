import assert from "node:assert/strict";
import { test } from "node:test";
import { contarPorFecha } from "./aprobadas.ts";

test("cuenta por día, mes y año", () => {
  const c = contarPorFecha(["2026-11-18", "2026-11-18", "2026-10-01"]);
  assert.deepEqual([c.get("2026-11-18"), c.get("2026-11"), c.get("2026")], [2, 2, 3]);
});
