import assert from "node:assert/strict";
import { test } from "node:test";
import type { Asunto } from "../../src/shared/services/asuntos.ts";
import { unirRepetidas } from "./unirRepetidas.ts";

const ley = (oficial: string, seccion = "Debates de totalidad", fecha = "2024-03-01") =>
  ({ oficial, fecha, clase: "Ley", estado: "caducada", autor: "x", boeUrl: null, reparto: null, decisiva: { titulo: seccion } }) as unknown as Asunto;

test("une el mismo texto aunque cambie el autor escrito o el punto final", () => {
  assert.equal(unirRepetidas([
    ley("Proposición de Ley de vivienda."),
    ley("Proposición de Ley del Grupo Parlamentario Popular, de vivienda", "Toma en consideración", "2024-02-01"),
  ]).length, 1);
});

test("dos propuestas distintas con el mismo nombre se quedan las dos", () => {
  assert.equal(unirRepetidas([
    ley("Proposición de Ley del Grupo Parlamentario Popular, de vivienda"),
    ley("Proposición de Ley del Grupo Parlamentario Socialista, de vivienda"),
  ]).length, 2);
  assert.equal(unirRepetidas([ley("Proposición de Ley de deporte", "Toma en consideración"), ley("Proposición de Ley de deporte.", "Toma en consideración")]).length, 2);
});
