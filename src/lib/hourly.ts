// Node 단위 테스트에서 직접 불러오므로 "@/" 별칭은 import type으로만 쓴다.
import type { HourlyWeather } from "@/types/weather";

const HOUR = 60 * 60 * 1000;

/** 이미 끝난 시간을 빼고 현재 시각이 속한 시간부터 count개를 돌려준다. */
export function getUpcomingHours(
  hourly: HourlyWeather[],
  utcOffsetSeconds: number,
  now: number,
  count = 24,
): HourlyWeather[] {
  // time은 시간대 표시가 없는 현지 시각이라 응답의 UTC 오프셋으로 환산한다.
  return hourly
    .filter((h) => Date.parse(`${h.time}:00Z`) - utcOffsetSeconds * 1000 + HOUR > now)
    .slice(0, count);
}
