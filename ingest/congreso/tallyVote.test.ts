import assert from "node:assert/strict";
import { test } from "node:test";
import type { Norma } from "../../src/shared/types.ts";
import { linkVotes } from "./linkVotes.ts";
import { tallyVote } from "./tallyVote.ts";

const raw = {
  informacion: { sesion: 1, numeroVotacion: 2, fecha: "7/9/2026", titulo: "Convalidación", textoExpediente: "Real Decreto-ley 5/2026, de prueba" },
  totales: { asentimiento: "No", afavor: 2, enContra: 1, abstenciones: 0, noVotan: 0 },
  votaciones: [{ grupo: "A", voto: "Sí" }, { grupo: "A", voto: "Sí" }, { grupo: "B", voto: "No" }],
};

test("recuenta por grupo y decide el resultado", () => {
  const v = tallyVote(raw);
  assert.equal(v.fecha, "2026-09-07");
  assert.equal(v.aprobada, true);
  assert.deepEqual(v.grupos[0], { grupo: "A", escanos: 2, si: 2, no: 0, abstencion: 0, noVota: 0 });
});

test("la votación de conjunto de una orgánica exige 176", () => {
  const v = tallyVote({ ...raw, informacion: { ...raw.informacion, titulo: "Votación de conjunto de Ley Orgánica" } });
  assert.equal(v.aprobada, false);
});

test("enlaza por número oficial", () => {
  const norm = { id: "X", rango: "Real Decreto-ley", numero: "5/2026" } as Norma;
  assert.equal(linkVotes([tallyVote(raw)], [norm])[0]!.normaId, "X");
});
