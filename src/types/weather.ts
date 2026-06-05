/** Normalized weather data from OpenWeatherMap */
export interface WeatherData {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  description: string;
  icon: string;
  sunrise: number;
  sunset: number;
  /** Main group: Clear, Clouds, Rain, etc. */
  main: string;
  /** True when using built-in demo data (no API key) */
  isDemo?: boolean;
}

export type WeatherMood =
  | "sunny"
  | "rainy"
  | "cold"
  | "cloudy"
  | "storm"
  | "foggy";

export type TimeOfDay = "morning" | "afternoon" | "evening" | "night";

export type OutfitKey =
  | "raincoat"
  | "sweater"
  | "sunglasses"
  | "pajamas"
  | "nightcap";

export interface OutfitState {
  raincoat: boolean;
  sweater: boolean;
  sunglasses: boolean;
  pajamas: boolean;
  nightcap: boolean;
}

/** Raw OpenWeatherMap current weather response (subset we use) */
export interface OpenWeatherResponse {
  name: string;
  sys: { country: string; sunrise: number; sunset: number };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: { speed: number };
}
