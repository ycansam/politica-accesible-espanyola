import assert from "node:assert/strict";
import { test } from "node:test";
import { normasDelSumario } from "./normasDelSumario.ts";

const dia = (nombre: string, titulo: string) => ({ seccion: [{ departamento: [{ nombre, epigrafe: [{ item: { identificador: "BOE-A-1", titulo } }] }] }] });

test("recoge las leyes del Estado y descarta las autonómicas y los decretos corrientes", () => {
  const [ley] = normasDelSumario(dia("JEFATURA DEL ESTADO", "Ley Orgánica 3/2025, de 27 de junio, por la que se modifica otra."), "2025-06-28");
  assert.equal(ley!.rango, "Ley Orgánica");
  assert.equal(ley!.disposicion, "2025-06-27");
  assert.equal(normasDelSumario(dia("COMUNIDAD DE MADRID", "Ley 2/2025, de 3 de abril, de caza."), "2025-04-04").length, 0);
  assert.equal(normasDelSumario(dia("MINISTERIO DE HACIENDA", "Real Decreto 5/2025, de 3 de abril, de algo."), "2025-04-04").length, 0);
});
