"use client";

import { useState } from "react";
import type { DailyWeather, HourlyWeather } from "@/types/weather";
import { DayCard } from "./DayCard";
import { DayDetail } from "./DayDetail";
import { HourlyForecast } from "./HourlyForecast";

interface Props {
  daily: DailyWeather[];
  hourly: HourlyWeather[];
  utcOffsetSeconds: number;
  locationKey: string;
  isCelsius: boolean;
}

export function WeeklyForecast({ daily, hourly, utcOffsetSeconds, locationKey, isCelsius }: Props) {
  const [selected, setSelected] = useState(0);

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold">7일 예보</h2>
      <div className="grid grid-cols-7 gap-2">
        {daily.map((day, i) => (
          <DayCard
            key={day.date}
            day={day}
            index={i}
            isSelected={selected === i}
            isCelsius={isCelsius}
            onClick={() => setSelected(i)}
          />
        ))}
      </div>
      <DayDetail day={daily[selected]} index={selected} isCelsius={isCelsius} />
      {selected === 0 && (
        // key: 도시를 바꾸면 가로 스크롤을 처음으로 되돌린다
        <HourlyForecast
          key={locationKey}
          hourly={hourly}
          utcOffsetSeconds={utcOffsetSeconds}
          isCelsius={isCelsius}
        />
      )}
    </section>
  );
}
