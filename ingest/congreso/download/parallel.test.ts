import assert from "node:assert/strict";
import { test } from "node:test";
import { reintentar, repartir } from "./parallel.ts";

test("reparte toda la cola y para al primer error", async () => {
  const hechas: number[] = [];
  await repartir([1, 2, 3, 4], ["a", "b"], async (_, n) => void hechas.push(n));
  assert.deepEqual(hechas.sort(), [1, 2, 3, 4]);
  const antes: number[] = [];
  await assert.rejects(repartir([1, 2, 3, 4], ["a"], async (_, n) => { antes.push(n); throw new Error("no"); }));
  assert.deepEqual(antes, [1]);
});

test("reintenta lo pasajero, nunca lo definitivo", async () => {
  let veces = 0;
  assert.equal(await reintentar(async () => (++veces < 2 ? Promise.reject(new Error("red")) : "ok"), () => false, 1), "ok");
  let rechazos = 0;
  await assert.rejects(reintentar(async () => { rechazos++; throw new Error("403"); }, () => true, 1));
  assert.equal(rechazos, 1);
});
