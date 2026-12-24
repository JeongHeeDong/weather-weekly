export interface GeoLocation {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
  timezone: string;
}

export interface CurrentWeather {
  temp: number;
  feelsLike: number;
  humidity: number;
  weatherCode: number;
  windSpeed: number;
  isDay: boolean;
}

export interface HourlyWeather {
  time: string; // 조회 지역 현지 시각 "2026-12-24T15:00"
  temp: number;
  weatherCode: number;
  precipitationProb: number;
  precipitation: number; // mm, 직전 1시간
  windSpeed: number; // m/s
  isDay: boolean;
}

export interface DailyWeather {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationProb: number;
  windSpeed: number;
  uvIndex: number;
  sunrise: string;
  sunset: string;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyWeather[];
  daily: DailyWeather[];
  utcOffsetSeconds: number;
  location: GeoLocation;
}

export interface SearchResult {
  id: number;
  name: string;
  country: string;
  admin1: string;
  latitude: number;
  longitude: number;
  timezone: string;
}
