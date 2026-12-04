import assert from "node:assert/strict";
import { test } from "node:test";
import { noExplicaNada } from "./vacia.ts";

test("repetir el nombre de la ley no explica nada", () => {
  assert.ok(noExplicaNada("Proponía modificar la Ley Orgánica 5/2005 de la Defensa Nacional."));
});

test("decir para qué sí explica", () => {
  assert.ok(!noExplicaNada("Proponía modificar el Código Penal para castigar las okupaciones."));
  assert.ok(!noExplicaNada("Proponía regular los servicios de atención al cliente."));
});
