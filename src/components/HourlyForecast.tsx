import type { HourlyWeather } from "@/types/weather";
import { getUpcomingHours } from "@/lib/hourly";
import { convert } from "@/lib/temperature";
import { getWeatherInfo } from "@/lib/weatherCodes";

interface Props {
  hourly: HourlyWeather[];
  utcOffsetSeconds: number;
  isCelsius: boolean;
}

export function HourlyForecast({ hourly, utcOffsetSeconds, isCelsius }: Props) {
  const hours = getUpcomingHours(hourly, utcOffsetSeconds, Date.now());
  if (hours.length === 0) return null;

  const unit = isCelsius ? "°C" : "°F";
  const firstDate = hours[0].time.slice(0, 10);
  const nextDayIndex = hours.findIndex((h) => h.time.slice(0, 10) !== firstDate);

  return (
    <div className="rounded-2xl p-5" style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)" }}>
      <h3 className="text-lg font-semibold mb-4">시간대별 예보</h3>
      <div
        role="region"
        aria-label="시간대별 예보"
        tabIndex={0}
        className="overflow-x-auto rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
      >
        <ul className="flex w-max gap-1 pb-2">
          {hours.map((hour, i) => {
            const info = getWeatherInfo(hour.weatherCode, hour.isDay);
            const isNow = i === 0;
            const isNextDay = i === nextDayIndex;

            return (
              <li
                key={hour.time}
                className={isNextDay ? "ml-1 pl-2" : ""}
                style={isNextDay ? { borderLeft: "1px solid var(--text-secondary)" } : undefined}
              >
                <p className="h-5 px-2 text-xs font-semibold text-blue-500">{isNextDay && "내일"}</p>
                <div
                  className="w-16 rounded-xl py-2 flex flex-col items-center gap-1"
                  style={{
                    background: isNow ? "rgba(59, 130, 246, 0.15)" : "transparent",
                    border: isNow ? "1px solid rgba(96, 165, 250, 0.6)" : "1px solid transparent",
                  }}
                >
                  <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                    {isNow ? "지금" : `${Number(hour.time.slice(11, 13))}시`}
                  </span>
                  <span className="text-2xl" role="img" aria-label={info.label}>{info.emoji}</span>
                  <span className="text-sm font-bold">{convert(hour.temp, isCelsius)}{unit}</span>
                  <span className="h-4 text-xs text-blue-400">
                    {hour.precipitationProb > 0 && `💧${hour.precipitationProb}%`}
                  </span>
                  <span className="h-4 text-xs text-blue-400">
                    {hour.precipitation > 0 && `${hour.precipitation}mm`}
                  </span>
                  <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    {hour.windSpeed.toFixed(1)}m/s
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
