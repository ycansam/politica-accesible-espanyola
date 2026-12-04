import assert from "node:assert/strict";
import { test } from "node:test";
import { citaDe } from "./buscarDecretos.ts";

test("saca el número y la fecha del nombre del decreto", () => {
  assert.deepEqual(citaDe("Real Decreto-Ley 23/2026, de 8 de septiembre, por el que se adopta"), { numero: "23/2026", fecha: "2026-09-08" });
  assert.equal(citaDe("Proyecto de Ley de Metrología"), null);
});
