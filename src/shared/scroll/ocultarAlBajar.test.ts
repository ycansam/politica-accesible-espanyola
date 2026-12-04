import assert from "node:assert/strict";
import { test } from "node:test";
import { ocultarAlBajar } from "./ocultarAlBajar.ts";

test("se esconde al bajar, vuelve al subir e ignora los temblores", () => {
  const abajo = ocultarAlBajar({ oculta: false, y: 200 }, 300);
  assert.equal(abajo.oculta, true);
  assert.equal(ocultarAlBajar(abajo, 297), abajo);
  assert.equal(ocultarAlBajar(abajo, 260).oculta, false);
  assert.equal(ocultarAlBajar(abajo, 40).oculta, false);
});
