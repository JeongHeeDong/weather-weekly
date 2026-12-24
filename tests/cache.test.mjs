import assert from "node:assert/strict";
import { test } from "node:test";
import { getCached, getStale, setCached } from "../src/lib/cache.ts";

const MINUTE = 60_000;

test("10분까지는 캐시, 6시간까지는 대체 응답, 그 뒤에는 없음", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 0 });
  setCached("k", { v: 1 });

  t.mock.timers.setTime(10 * MINUTE);
  assert.deepEqual(getCached("k"), { v: 1 });

  t.mock.timers.setTime(10 * MINUTE + 1);
  assert.equal(getCached("k"), null);
  assert.deepEqual(getStale("k"), { v: 1 });

  t.mock.timers.setTime(360 * MINUTE);
  assert.deepEqual(getStale("k"), { v: 1 });

  t.mock.timers.setTime(360 * MINUTE + 1);
  assert.equal(getStale("k"), null);
  assert.equal(getCached("k"), null);
});

test("없는 키는 둘 다 null", () => {
  assert.equal(getCached("none"), null);
  assert.equal(getStale("none"), null);
});
