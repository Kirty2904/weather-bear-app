"use client";

import { motion } from "framer-motion";
import {
  Droplets,
  MapPin,
  Sunrise,
  Sunset,
  Wind,
} from "lucide-react";
import type { WeatherData } from "@/types/weather";
import { formatSunTime } from "@/utils/timeOfDay";
import { getMoodLabel, getWeatherMood } from "@/utils/weatherMood";

interface WeatherCardProps {
  weather: WeatherData;
}

const iconMap: Record<string, string> = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Fog: "🌫️",
};

export function WeatherCard({ weather }: WeatherCardProps) {
  const mood = getWeatherMood(weather);
  const emoji = iconMap[weather.main] ?? "🌈";

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card w-full rounded-3xl p-5 shadow-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-rose-400" />
            <span>
              {weather.city}, {weather.country}
            </span>
          </div>
          <p className="mt-1 font-display text-xs capitalize text-slate-500 dark:text-slate-400">
            {weather.description}
          </p>
          <p className="mt-2 font-display text-xs font-medium text-violet-600 dark:text-violet-300">
            {getMoodLabel(mood)}
          </p>
        </div>
        <motion.span
          className="text-4xl"
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ repeat: Infinity, duration: 6 }}
        >
          {emoji}
        </motion.span>
      </div>

      <motion.div
        className="mt-4 flex items-end gap-2"
        key={weather.temp}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <span className="font-display text-5xl font-bold tracking-tight text-slate-800 dark:text-white">
          {weather.temp}°
        </span>
        <span className="mb-2 text-sm text-slate-500">
          feels {weather.feelsLike}°
        </span>
      </motion.div>

      <div className="mt-4 flex flex-wrap gap-2">
        <StatChip
          icon={<Droplets className="h-3.5 w-3.5 text-sky-500" />}
          label="Humidity"
          value={`${weather.humidity}%`}
        />
        <StatChip
          icon={<Wind className="h-3.5 w-3.5 text-teal-500" />}
          label="Wind"
          value={`${weather.windSpeed} m/s`}
        />
        <StatChip
          icon={<Sunrise className="h-3.5 w-3.5 text-amber-500" />}
          label="Sunrise"
          value={formatSunTime(weather.sunrise)}
        />
        <StatChip
          icon={<Sunset className="h-3.5 w-3.5 text-orange-500" />}
          label="Sunset"
          value={formatSunTime(weather.sunset)}
        />
      </div>
    </motion.div>
  );
}

function StatChip({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-1.5 rounded-2xl bg-white/50 px-3 py-1.5 text-xs dark:bg-white/10">
      {icon}
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-semibold text-slate-700 dark:text-slate-200">
        {value}
      </span>
    </div>
  );
}
