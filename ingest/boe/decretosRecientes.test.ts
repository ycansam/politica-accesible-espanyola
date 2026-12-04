import assert from "node:assert/strict";
import { test } from "node:test";
import { completarDecretos } from "./decretosRecientes.ts";

const decreto = (n: string) => ({ id: `d${n}`, publicado: "2026-10-07", titulo: `Real Decreto-ley ${n}/2026, de 6 de octubre, por el que se adoptan medidas.` });
const acuerdo = { id: "r", publicado: "2026-11-13", titulo: "Resolución de 12 de noviembre de 2026, del Congreso de los Diputados, por la que se ordena la publicación del Acuerdo de derogación del Real Decreto-ley 28/2026, de 6 de octubre." };

test("toma del BOE la decisión del Congreso y deja pendiente lo que no la tiene", () => {
  const [a, b] = completarDecretos([], [decreto("28"), decreto("44"), acuerdo]);
  assert.deepEqual([a!.estado, a!.fecha, b!.estado], ["fracaso", "2026-11-12", "debate"]);
});
