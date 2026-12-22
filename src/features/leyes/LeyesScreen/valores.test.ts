import assert from "node:assert/strict";
import { test } from "node:test";
import { cambiar, escribirValores, leerValores, VACIOS } from "./valores.ts";

test("los filtros de leyes van y vuelven de la dirección", () => {
  assert.equal(escribirValores(VACIOS), "");
  const v = { filtro: "urgentes", texto: "agua", tema: "Vivienda" };
  assert.deepEqual(leerValores(new URLSearchParams(escribirValores(v))), v);
  assert.deepEqual(leerValores(new URLSearchParams("tipo=constructor&tema=x")), VACIOS);
});

test("al buscar se miran todas las normas y al borrar se vuelve a las leyes", () => {
  const buscando = cambiar(VACIOS, { texto: "agua" });
  assert.equal(buscando.filtro, "todo");
  assert.equal(escribirValores(buscando), "q=agua");
  assert.deepEqual(cambiar(buscando, { texto: "" }), VACIOS);
});
