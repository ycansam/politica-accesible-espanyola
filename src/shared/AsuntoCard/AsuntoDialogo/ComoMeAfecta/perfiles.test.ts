import assert from "node:assert/strict";
import { test } from "node:test";
import { afectaA } from "./perfiles.ts";

const ley = (que: string, perfil = "") => ({ que, afecta: perfil ? [{ perfil, texto: "" }] : [] });

test("basta con que coincida uno de los perfiles elegidos", () => {
  assert.ok(afectaA(ley("Cambia permisos.", "trabajador"), ["joven", "trabajador"]));
  assert.ok(!afectaA(ley("Cambia permisos.", "trabajador"), ["joven"]));
});

test("«comunidades autónomas» no son autónomos", () => {
  assert.ok(!afectaA(ley("Reparte dinero entre las comunidades autónomas."), ["autonomo"]));
  assert.ok(afectaA(ley("Rebaja la cuota de los trabajadores autónomos."), ["autonomo"]));
});

test("con solo el nombre oficial no se clasifica", () => {
  assert.ok(!afectaA({ ...ley("Proponía regular el alquiler."), soloTitulo: true }, ["alquiler"]));
});
