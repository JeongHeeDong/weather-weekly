export function convert(temp: number, isCelsius: boolean) {
  return isCelsius ? temp : Math.round(temp * 9 / 5 + 32);
}
