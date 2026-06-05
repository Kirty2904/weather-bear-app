import type { OpenWeatherResponse, WeatherData } from "@/types/weather";
import { getMuradnagarSunTimes } from "@/utils/timeOfDay";

const CITY = "Muradnagar";
const COUNTRY = "IN";

const PLACEHOLDER_KEYS = new Set([
  "",
  "your_api_key_here",
  "your_actual_api_key_here",
  "paste_your_key_here",
]);

/** True when no real OpenWeather key is configured */
export function isPlaceholderApiKey(key: string | undefined): boolean {
  if (!key) return true;
  return PLACEHOLDER_KEYS.has(key.trim());
}

/**
 * Reusable weather service — fetches current conditions from OpenWeatherMap.
 * Falls back to demo data when the key is missing, invalid, or the API fails.
 */
export async function fetchCurrentWeather(): Promise<WeatherData> {
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

  if (isPlaceholderApiKey(apiKey)) {
    return { ...getDemoWeather(), isDemo: true };
  }

  try {
    const url = new URL("https://api.openweathermap.org/data/2.5/weather");
    url.searchParams.set("q", `${CITY},${COUNTRY}`);
    url.searchParams.set("units", "metric");
    url.searchParams.set("appid", apiKey!);

    const response = await fetch(url.toString(), { cache: "no-store" });

    if (!response.ok) {
      return { ...getDemoWeather(), isDemo: true };
    }

    const data: OpenWeatherResponse = await response.json();
    return normalizeWeather(data);
  } catch {
    return { ...getDemoWeather(), isDemo: true };
  }
}

function normalizeWeather(data: OpenWeatherResponse): WeatherData {
  const w = data.weather[0];
  return {
    city: data.name,
    country: data.sys.country,
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    condition: w.main,
    description: w.description,
    icon: w.icon,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    main: w.main,
  };
}

/** Sample data so the app runs without an API key (local preview only) */
export function getDemoWeather(): WeatherData {
  const { sunrise, sunset } = getMuradnagarSunTimes();
  return {
    city: CITY,
    country: COUNTRY,
    temp: 28,
    feelsLike: 30,
    humidity: 62,
    windSpeed: 3.2,
    condition: "Clear",
    description: "clear sky",
    icon: "01d",
    sunrise,
    sunset,
    main: "Clear",
  };
}

export { CITY, COUNTRY };
