import assert from "node:assert/strict";
import { test } from "node:test";
import { fichaDeRuta, rutaDeFicha } from "./enlaces.ts";

test("la dirección lleva la sección y el identificador, y se puede volver a leer", () => {
  assert.equal(rutaDeFicha("ley", "BOE-A-1", "congreso"), "congreso/BOE-A-1");
  assert.equal(rutaDeFicha("norma", "BOE-A-1", "leyes"), "leyes/BOE-A-1");
  assert.equal(rutaDeFicha("norma", "BOE-A-1", "calendario"), "calendario/norma/BOE-A-1");
  assert.equal(rutaDeFicha("ley", "BOE-A-1", ""), "congreso/BOE-A-1");
  assert.deepEqual(fichaDeRuta("gobiernos/BOE-A-1"), { tipo: "ley", id: "BOE-A-1", pantalla: "gobiernos" });
  assert.deepEqual(fichaDeRuta("calendario/norma/BOE-A-1"), { tipo: "norma", id: "BOE-A-1", pantalla: "calendario" });
});

test("los enlaces antiguos siguen valiendo y uno roto se ignora", () => {
  assert.deepEqual(fichaDeRuta("ley/Alquiler%20y%20vivienda"), { tipo: "ley", id: "Alquiler y vivienda", pantalla: "congreso" });
  assert.equal(fichaDeRuta("calendario"), null);
  assert.equal(fichaDeRuta("ley/%E0%A4%A"), null);
});
