import assert from "node:assert/strict";
import { test } from "node:test";
import { cambiar, escribirValores, leerValores, TODOS, VACIOS } from "./valores.ts";

const ida = (v: typeof VACIOS) => leerValores(new URLSearchParams(escribirValores(v)));

test("sin filtros la dirección queda limpia", () => {
  assert.equal(escribirValores(VACIOS), "");
  assert.deepEqual(leerValores(new URLSearchParams("")), VACIOS);
});

test("los filtros van y vuelven de la dirección sin cambiar", () => {
  const v = { ...VACIOS, estado: "fracaso" as const, tema: "Impuestos y dinero", clase: "Ley", texto: "año 37,5 & más", partido: "EH Bildu", sentido: "contra" as const, perfiles: ["autonomo", "alquiler"], desglose: true, fijado: "rajoy" };
  assert.deepEqual(ida(v), v);
});

test("buscar un texto mira en todos los resultados y gobiernos; al borrarlo se vuelve a lo de antes", () => {
  const buscando = cambiar(VACIOS, { texto: "vicaria" }, "sanchez");
  assert.equal(buscando.estado, "todas");
  assert.equal(buscando.fijado, TODOS);
  assert.equal(escribirValores(buscando), "q=vicaria");
  assert.deepEqual(ida(buscando), buscando);
  assert.deepEqual(cambiar(buscando, { texto: "" }, "sanchez"), VACIOS);
});

test("buscar respeta un resultado elegido a mano", () => {
  const v = cambiar(cambiar(VACIOS, { estado: "fracaso" }, "rajoy"), { texto: "agua" }, "rajoy");
  assert.equal(v.estado, "fracaso");
});

test("los demás filtros se quedan en el gobierno que se está viendo", () => {
  assert.equal(cambiar(VACIOS, { tema: "Vivienda" }, "rajoy").fijado, "rajoy");
});

test("lo desconocido en la dirección se ignora", () => {
  assert.deepEqual(leerValores(new URLSearchParams("resultado=x&tema=__proto__&tipo=constructor&soy=nadie&gobierno=yo&voto=favor")), VACIOS);
});
