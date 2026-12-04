import assert from "node:assert/strict";
import { test } from "node:test";
import { inicioAnterior } from "./ventana.ts";

test("sube una tanda sin partir un grupo", () => {
  const items = ["a", "a", "b", "b", "b", "c"];
  assert.equal(inicioAnterior(items, 5, 2, (x) => x), 2);
  assert.equal(inicioAnterior(items, 2, 5, (x) => x), 0);
});
