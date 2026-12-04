import assert from "node:assert/strict";
import { test } from "node:test";
import { validar } from "./validar.ts";

test("se descarta lo que no se puede comprobar en el texto", () => {
  const texto = "Se sube el sueldo de los empleados públicos un dos por ciento este año.";
  const e = validar({ n: "1", que: "Sube sueldos.", afecta: [
    { perfil: "empleado-publico", texto: "Cobras más.", cita: "el sueldo de los empleados públicos un dos por ciento" },
    { perfil: "pensionista", texto: "Inventado.", cita: "las pensiones suben también un diez por ciento" },
  ] }, texto);
  assert.deepEqual(e.afecta, [{ perfil: "empleado-publico", texto: "Cobras más." }]);
});
