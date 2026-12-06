import assert from "node:assert/strict";
import { test } from "node:test";
import { afectaA, explicacionDe } from "./perfiles.ts";

const ley = (que: string, perfil = "") => ({ que, afecta: perfil ? [{ perfil, texto: "" }] : [] });

test("basta con que coincida uno de los perfiles elegidos", () => {
  assert.ok(afectaA(ley("Cambia permisos.", "trabajador"), ["joven", "trabajador"]));
  assert.ok(!afectaA(ley("Cambia permisos.", "trabajador"), ["joven"]));
});

test("«comunidades autónomas» no son autónomos", () => {
  assert.ok(!afectaA(ley("Reparte dinero entre las comunidades autónomas."), ["autonomo"]));
  assert.ok(afectaA(ley("Rebaja la cuota de los trabajadores autónomos."), ["autonomo"]));
});

test("con solo el nombre oficial se busca en el nombre, sin adivinar perfiles de la ficha", () => {
  const solo = { ...ley("Proponía regular el alquiler.", "trabajador"), soloTitulo: true };
  assert.ok(!afectaA(solo, ["alquiler"]));
  assert.ok(afectaA(solo, ["alquiler"], "Más estabilidad en los alquileres de vivienda"));
  assert.ok(!afectaA(solo, ["trabajador"], "Ley de trabajadores"));
  assert.ok(afectaA(undefined, ["parado"], "Protección por desempleo."));
});

test("«dependencia» de los combustibles no es discapacidad", () => {
  assert.ok(!afectaA(ley("Reduce la dependencia de combustibles fósiles."), ["discapacidad"]));
  assert.ok(afectaA(ley("Sube la financiación del sistema de dependencia."), ["discapacidad"]));
});

test("un asunto separado usa la explicación de su ley", () => {
  const ex = { "ley a": 1 };
  assert.equal(explicacionDe(ex, "ley a · 2019-05-01"), 1);
  assert.equal(explicacionDe(ex, "otra"), undefined);
});
