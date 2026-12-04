import assert from "node:assert/strict";
import { test } from "node:test";
import { agrupar, contar } from "./agrupar.ts";

test("agrupa en orden de aparición y cuenta", () => {
  const items = ["b1", "a1", "b2"];
  assert.deepEqual(agrupar(items, (i) => i[0]!), [{ clave: "b", items: ["b1", "b2"] }, { clave: "a", items: ["a1"] }]);
  assert.equal(contar(items, (i) => i[0]!).get("b"), 2);
});
