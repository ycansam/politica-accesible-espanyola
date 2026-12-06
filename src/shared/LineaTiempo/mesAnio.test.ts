import assert from "node:assert/strict";
import { test } from "node:test";
import { mesAnio, mesLargo } from "./mesAnio.ts";

test("mesAnio deja mes y año separados por un punto", () => {
  assert.equal(mesAnio("2023-04-17"), "04.2023");
  assert.equal(mesAnio("2018-06-02"), "06.2018");
});

test("mesLargo escribe el mes entero", () => {
  assert.equal(mesLargo("2023-04-17"), "abril de 2023");
  assert.equal(mesLargo("2020-01-08"), "enero de 2020");
});
