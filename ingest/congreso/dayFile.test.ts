import assert from "node:assert/strict";
import { test } from "node:test";
import { packDay, unpackDay } from "./dayFile.ts";

test("empaquetar un día no pierde votos aunque cambien los diputados, y no guarda sus nombres", () => {
  const base = { informacion: { sesion: 1, numeroVotacion: 1, fecha: "1/1/2026" }, totales: { afavor: 1 } };
  const votes = [
    { ...base, votaciones: [{ diputado: "Ana", grupo: "A", voto: "Sí" }] },
    { ...base, votaciones: [{ diputado: "Luis", grupo: "B", voto: "Abstención" }] },
  ];
  const sinNombres = votes.map((v) => ({ ...v, votaciones: v.votaciones.map((x) => ({ ...x, diputado: "" })) }));
  assert.deepEqual(unpackDay(packDay(votes)), sinNombres);
});
