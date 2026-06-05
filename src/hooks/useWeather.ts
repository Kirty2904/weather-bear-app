"use client";

import { useEffect, useState } from "react";
import { getDemoWeather } from "@/services/weather";
import type { WeatherData } from "@/types/weather";

interface UseWeatherResult {
  weather: WeatherData | null;
  loading: boolean;
}

async function fetchWeatherFromApi(): Promise<WeatherData> {
  const res = await fetch("/api/weather");
  if (!res.ok) {
    return { ...getDemoWeather(), isDemo: true };
  }
  return (await res.json()) as WeatherData;
}

/** Client hook for weather in Muradnagar (live API or demo fallback). */
export function useWeather(): UseWeatherResult {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetchWeatherFromApi()
      .then((data) => {
        if (!cancelled) setWeather(data);
      })
      .catch(() => {
        if (!cancelled) setWeather({ ...getDemoWeather(), isDemo: true });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { weather, loading };
}
