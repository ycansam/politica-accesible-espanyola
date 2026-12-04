import assert from "node:assert/strict";
import { test } from "node:test";
import { fichaDeRuta, rutaDeFicha } from "./enlaces.ts";

test("un enlace a una ficha se puede volver a leer, y uno roto se ignora", () => {
  assert.deepEqual(fichaDeRuta(rutaDeFicha("ley", "Alquiler / vivienda")), { tipo: "ley", id: "Alquiler / vivienda" });
  assert.equal(fichaDeRuta("calendario"), null);
  assert.equal(fichaDeRuta("ley/%E0%A4%A"), null);
});
