const forecastUrl =
  "https://api.open-meteo.com/v1/forecast?latitude=40.6782&longitude=-73.9442" +
  "&current=temperature_2m,weather_code,is_day&temperature_unit=fahrenheit&timezone=America%2FNew_York";

// Open-Meteo's WMO weather codes, grouped by condition.
const conditions: Partial<Record<number, string>> = {
  1: "mostly clear",
  2: "partly cloudy",
  3: "overcast",
  45: "foggy",
  48: "freezing fog",
  51: "light drizzle",
  53: "drizzle",
  55: "heavy drizzle",
  56: "freezing drizzle",
  57: "freezing drizzle",
  61: "light rain",
  63: "rain",
  65: "heavy rain",
  66: "freezing rain",
  67: "freezing rain",
  71: "light snow",
  73: "snow",
  75: "heavy snow",
  77: "snow grains",
  80: "light showers",
  81: "showers",
  82: "heavy showers",
  85: "snow showers",
  86: "heavy snow showers",
  95: "thunderstorms",
  96: "storms with hail",
  99: "storms with hail",
};

export async function getBrooklynWeather(signal: AbortSignal) {
  const response = await fetch(forecastUrl, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]),
  });
  if (!response.ok) throw new Error(`Open-Meteo returned ${response.status}`);

  const { current } = await response.json();
  if (!Number.isFinite(current?.temperature_2m)) {
    throw new Error("Missing Brooklyn temperature");
  }

  const temperature = `${Math.round(current.temperature_2m)}°F`;
  const description = current.weather_code === 0
    ? (current.is_day === 1 ? "sunny" : "clear skies")
    : conditions[current.weather_code];
  return description ? `${description}, ${temperature}` : temperature;
}
