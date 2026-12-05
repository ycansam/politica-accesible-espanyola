import assert from "node:assert/strict";
import { test } from "node:test";
import { autoresDeLoCaido, comparar, propuestasDe, rechazos } from "./comparacion.ts";

const asunto = (autor: string, estado: string) => ({ autor, estado, reparto: null }) as never;

test("sin votos por partido no hay barras de voto", () => {
  assert.deepEqual(comparar([asunto("La presentó el Gobierno", "adelante")], "gobierno", "PSOE"), []);
  assert.deepEqual(comparar([asunto("La presentó el Gobierno", "adelante")], "recibido", "PSOE"), []);
});

test("en lo tumbado todos se miden sobre las mismas propuestas del Gobierno", () => {
  const voto = (autor: string, grupos: string[]) =>
    ({ autor, estado: "fracaso", reparto: { titulo: "", grupos: grupos.map((grupo) => ({ grupo, si: 0, no: 5, abstencion: 0, noVota: 0 })) } }) as never;
  const gobierno = "La presentó el Gobierno";
  const barras = comparar([voto(gobierno, ["GP", "GVOX"]), voto(gobierno, ["GP"]), voto("La presentó Vox", ["GP"])], "caido", "PSOE");
  assert.deepEqual(barras.map((b) => [b.contra, b.total]), [[2, 2], [1, 2]]);
});

test("lo rechazado a cualquiera incluye todos los autores y sitúa las cifras", () => {
  const voto = (autor: string, estado: string) =>
    ({ autor, estado, reparto: { titulo: "", grupos: [{ grupo: "GP", si: 0, no: 5, abstencion: 0, noVota: 0 }] } }) as never;
  const asuntos = [voto("La presentó el Gobierno", "fracaso"), voto("La presentó Vox", "fracaso"), voto("La presentó el Gobierno", "caducada")];
  assert.deepEqual(comparar(asuntos, "caidoTodo", "PSOE").map((b) => [b.contra, b.total]), [[2, 2]]);
  assert.deepEqual(rechazos(asuntos), { todas: 2, todasConVotos: 2, gobierno: 1, gobiernoConVotos: 1, gobiernoSinTerminar: 1 });
});

test("se puede mirar lo rechazado de un solo proponente", () => {
  const voto = (autor: string) =>
    ({ autor, estado: "fracaso", reparto: { titulo: "", grupos: [{ grupo: "GP", si: 0, no: 5, abstencion: 0, noVota: 0 }] } }) as never;
  const asuntos = [voto("La presentó Vox"), voto("La presentó Vox"), voto("La presentó el Gobierno")];
  assert.deepEqual(autoresDeLoCaido(asuntos, "PSOE"), [{ nombre: "Vox", total: 2 }, { nombre: "PSOE", total: 1 }]);
  assert.equal(propuestasDe(asuntos, "Vox", "PSOE").length, 2);
});
