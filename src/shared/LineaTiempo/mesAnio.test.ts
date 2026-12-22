import assert from "node:assert/strict";
import { test } from "node:test";
import { mesAnio, mesLargo, tramoAnios } from "./mesAnio.ts";

test("mesAnio abrevia el mes", () => {
  assert.equal(mesAnio("2023-04-17"), "abr 2023");
  assert.equal(mesAnio("2018-06-02"), "jun 2018");
});

test("tramoAnios va del principio al final", () => {
  assert.equal(tramoAnios("2016-10-31", "2018-06-02"), "2016 – 2018");
  assert.equal(tramoAnios("2023-11-17", null), "2023 – hoy");
});

test("mesLargo escribe el mes entero", () => {
  assert.equal(mesLargo("2023-04-17"), "abril de 2023");
  assert.equal(mesLargo("2020-01-08"), "enero de 2020");
});
