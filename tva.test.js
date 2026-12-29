import { test } from "node:test";
import assert from "node:assert/strict";
import { adaugaTva, extrageTva, COTA_REDUSA } from "./tva.js";

test("100 lei fără TVA devin 121 lei cu TVA de 21%", () => {
  assert.deepEqual(adaugaTva(100), { fara: 100, tva: 21, total: 121 });
});

test("100 lei fără TVA devin 111 lei cu TVA de 11%", () => {
  assert.deepEqual(adaugaTva(100, COTA_REDUSA), { fara: 100, tva: 11, total: 111 });
});

test("din 121 lei cu TVA inclus, 21 lei sunt TVA", () => {
  assert.deepEqual(extrageTva(121), { fara: 100, tva: 21, total: 121 });
});

test("sumele sunt rotunjite la bani", () => {
  assert.deepEqual(adaugaTva(19.99), { fara: 19.99, tva: 4.2, total: 24.19 });
});
