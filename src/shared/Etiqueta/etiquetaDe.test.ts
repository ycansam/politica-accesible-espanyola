import assert from "node:assert/strict";
import { test } from "node:test";
import { etiquetaDe } from "./etiquetaDe.ts";

const ley = (titulo: string, boeUrl: string | null, explicacion = "") =>
  etiquetaDe({ estado: "adelante", clase: "Ley", decisiva: { titulo } as never, boeUrl, explicacion }).texto;

test("distingue lo aprobado en el Pleno de lo demás", () => {
  assert.equal(ley("Dictámenes de comisiones", "u"), "Aprobada");
  assert.equal(ley("Toma en consideración de Proposiciones de Ley.", "u"), "Aprobada sin voto final en el Pleno");
  assert.equal(ley("Dictámenes de comisiones", null, "Aprobada por el Congreso. Puede faltar el Senado antes de aplicarse."), "Aprobada solo en el Congreso");
});

test("un decreto decidido con las Cortes disueltas se marca como sin Pleno", () => {
  const decreto = etiquetaDe({ estado: "adelante", clase: "Decreto urgente", decisiva: { titulo: "", fecha: "2026-11-26" } as never, boeUrl: "u", explicacion: "" });
  assert.equal(decreto.texto, "Aprobada sin el Pleno");
});
