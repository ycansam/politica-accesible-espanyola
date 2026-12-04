import assert from "node:assert/strict";
import { test } from "node:test";
import type { Asunto } from "../../src/shared/services/asuntos.ts";
import { aplicarResultados } from "./aplicarResultados.ts";

const asunto = { clase: "Ley", estado: "caducada", fecha: "2024-05-01", oficial: "Proposición de Ley de ratios de enfermería en centros sanitarios", reparto: {} } as Asunto;
const iniciativa = (resultado: string, legislatura = 15) => ({ legislatura, resultado, titulo: "Proposición de Ley de ratios de enfermería en centros sanitarios." });

test("usa el resultado oficial de la misma legislatura y no decide si hay contradicción", () => {
  assert.equal(aplicarResultados([asunto], [iniciativa("rechazada")])[0]!.estado, "fracaso");
  assert.equal(aplicarResultados([asunto], [iniciativa("rechazada", 14)])[0]!.estado, "caducada");
  assert.equal(aplicarResultados([asunto], [iniciativa("rechazada"), iniciativa("aprobada")])[0], asunto);
});

test("lo aprobado solo en el Congreso que caduco en el Senado no cuenta como aprobado", () => {
  const congreso = { ...asunto, estado: "adelante" as const, explicacion: "Aprobada por el Congreso. Puede faltar el Senado antes de aplicarse." };
  assert.equal(aplicarResultados([congreso], [iniciativa("caducada")])[0]!.estado, "caducada");
  assert.equal(aplicarResultados([congreso], [iniciativa("rechazada", 14)])[0]!.estado, "adelante");
});
