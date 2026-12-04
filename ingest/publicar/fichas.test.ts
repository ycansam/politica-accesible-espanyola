import assert from "node:assert/strict";
import { test } from "node:test";
import { leerPasos } from "./fichas.ts";

test("lee los pasos de la tramitación con sus fechas", () => {
  const pasos = leerPasos("Pleno \nAprobación \ndesde 20/06/2024 hasta 27/06/2024 \nSenado \ndesde 27/06/2024 hasta 17/07/2024");
  assert.deepEqual(pasos, [
    { donde: "Pleno", fase: "Aprobación", desde: "2024-06-20", hasta: "2024-06-27" },
    { donde: "", fase: "Senado", desde: "2024-06-27", hasta: "2024-07-17" },
  ]);
});
