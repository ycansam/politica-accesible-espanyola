import assert from "node:assert/strict";
import { test } from "node:test";
import { tituloSencillo } from "./lenguaje.ts";

test("quita número, fecha, «de» inicial y punto final", () => {
  assert.equal(tituloSencillo("Ley 9/2025, de 3 de diciembre, de Movilidad Sostenible."), "Movilidad Sostenible");
});
