import assert from "node:assert/strict";
import { test } from "node:test";
import { diasDeRetraso } from "./antiguedad.ts";

test("solo avisa cuando los datos tienen más de cinco días", () => {
  const hoy = Date.parse("2026-12-22T12:00:00Z");
  assert.equal(diasDeRetraso("2026-12-22T10:00:00Z", hoy), null);
  assert.equal(diasDeRetraso("2026-12-17T10:00:00Z", hoy), null);
  assert.equal(diasDeRetraso("2026-12-06T10:00:00Z", hoy), 16);
});
