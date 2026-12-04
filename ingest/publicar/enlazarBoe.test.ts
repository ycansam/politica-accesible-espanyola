import assert from "node:assert/strict";
import { test } from "node:test";
import type { Asunto } from "../../src/shared/services/asuntos.ts";
import type { Norma } from "../../src/shared/types.ts";
import { enlazarBoe } from "./enlazarBoe.ts";

const norma = { id: "n1", rango: "Ley", titulo: "Ley 9/2025, de 3 de diciembre, de Movilidad Sostenible.", publicacion: "2025-12-04", url: "https://boe/n1" } as Norma;
const asunto = (estado: string, fecha = "2025-11-01") =>
  ({ clase: "Ley", estado, fecha, normaId: null, boeUrl: null, oficial: "Proyecto de Ley de Movilidad Sostenible." }) as Asunto;

test("enlaza la ley aprobada con su publicación y nada más", () => {
  assert.equal(enlazarBoe([asunto("adelante")], [norma])[0]!.boeUrl, "https://boe/n1");
  assert.equal(enlazarBoe([asunto("fracaso")], [norma])[0]!.boeUrl, null);
  assert.equal(enlazarBoe([asunto("adelante", "2019-01-01")], [norma])[0]!.boeUrl, null);
});

test("lo que parecía sin terminar pero está publicado pasa a aprobado, sin reparto", () => {
  const [a] = enlazarBoe([asunto("caducada")], [norma]);
  assert.equal(a!.estado, "adelante");
  assert.equal(a!.reparto, null);
});
