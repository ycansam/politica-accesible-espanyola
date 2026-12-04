import assert from "node:assert/strict";
import { test } from "node:test";
import type { Votacion } from "../../src/shared/types.ts";
import { partirVotos } from "./votos.ts";

const voto = (fecha: string) => ({ fecha, titulo: "", expediente: "", sesion: 1, numero: 1, grupos: [] }) as unknown as Votacion;

test("separa las votaciones por año y lista los días sin repetir", () => {
  const { porAnio, diasVotacion } = partirVotos([voto("2013-05-02"), voto("2012-01-01"), voto("2013-05-02")], []);
  assert.deepEqual([...porAnio.keys()].sort(), ["2012", "2013"]);
  assert.deepEqual(diasVotacion, ["2012-01-01", "2013-05-02"]);
});
