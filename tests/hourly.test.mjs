import assert from "node:assert/strict";
import { test } from "node:test";
import { getUpcomingHours } from "../src/lib/hourly.ts";

const KST = 9 * 3600;

/** 현지 시각 start부터 1시간 간격으로 26개를 만든다. */
function hoursFrom(start, count = 26) {
  const base = Date.parse(`${start}:00Z`);
  return Array.from({ length: count }, (_, i) => ({
    time: new Date(base + i * 3600_000).toISOString().slice(0, 16),
  }));
}

test("정시를 넘긴 캐시 응답은 지난 시간을 빼고 24칸을 채운다", () => {
  const result = getUpcomingHours(hoursFrom("2026-12-24T15:00"), KST, Date.parse("2026-12-24T16:05:00+09:00"));
  assert.equal(result[0].time, "2026-12-24T16:00");
  assert.equal(result.length, 24);
});

test("정각이 되면 직전 시간은 빠진다", () => {
  const result = getUpcomingHours(hoursFrom("2026-12-24T15:00"), KST, Date.parse("2026-12-24T16:00:00+09:00"));
  assert.equal(result[0].time, "2026-12-24T16:00");
});

test("정각 직전까지는 현재 시간이 남는다", () => {
  const result = getUpcomingHours(hoursFrom("2026-12-24T15:00"), KST, Date.parse("2026-12-24T15:59:59+09:00"));
  assert.equal(result[0].time, "2026-12-24T15:00");
});

test("자정을 넘기면 다음 날 0시부터 시작한다", () => {
  const result = getUpcomingHours(hoursFrom("2026-12-24T23:00"), KST, Date.parse("2026-12-25T00:05:00+09:00"));
  assert.equal(result[0].time, "2026-12-25T00:00");
  assert.equal(result.at(-1).time, "2026-12-25T23:00");
});

test("음수 오프셋(뉴욕)", () => {
  const result = getUpcomingHours(hoursFrom("2026-12-23T19:00"), -5 * 3600, Date.parse("2026-12-23T19:30:00-05:00"));
  assert.equal(result[0].time, "2026-12-23T19:00");
});

test("30분 오프셋(콜카타)은 한 시간 이른 첫 항목을 걸러낸다", () => {
  const result = getUpcomingHours(hoursFrom("2026-12-24T05:00"), 5.5 * 3600, Date.parse("2026-12-24T06:08:00+05:30"));
  assert.equal(result[0].time, "2026-12-24T06:00");
  assert.equal(result.length, 24);
});

test("빈 배열이거나 모두 지난 시간이면 0칸", () => {
  const now = Date.parse("2026-12-26T12:00:00+09:00");
  assert.deepEqual(getUpcomingHours([], KST, now), []);
  assert.deepEqual(getUpcomingHours(hoursFrom("2026-12-24T15:00"), KST, now), []);
});
