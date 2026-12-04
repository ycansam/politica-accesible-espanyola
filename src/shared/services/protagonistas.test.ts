import assert from "node:assert/strict";
import { test } from "node:test";
import type { Asunto } from "./asuntos.ts";
import { ladosDe } from "./protagonistas.ts";

const grupo = (codigo: string, si: number, no: number) => ({ grupo: codigo, escanos: si + no, si, no, abstencion: 0, noVota: 0 });
const asunto = (titulo: string, grupos: ReturnType<typeof grupo>[]) =>
  ({ estado: "fracaso", reparto: { titulo, grupos } }) as unknown as Asunto;

test("reparte los partidos entre a favor y en contra", () => {
  const a = asunto("Convalidación", [grupo("GS", 100, 0), grupo("GP", 0, 137)]);
  assert.deepEqual(ladosDe(a), { favor: ["PSOE"], contra: ["Partido Popular"] });
});

test("en una enmienda a la totalidad, votar a favor de la enmienda es estar en contra de la ley", () => {
  const a = asunto("Debates de totalidad", [grupo("GS", 0, 100), grupo("GP", 137, 0)]);
  assert.deepEqual(ladosDe(a), { favor: ["PSOE"], contra: ["Partido Popular"] });
});

test("sin votación sobre la ley entera no se atribuye nada a nadie", () => {
  assert.deepEqual(ladosDe({ reparto: null } as Asunto), { favor: [], contra: [] });
});
