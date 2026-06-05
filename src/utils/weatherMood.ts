import type { TimeOfDay, WeatherData, WeatherMood } from "@/types/weather";
import type { OutfitState } from "@/types/weather";

const COLD_THRESHOLD_C = 12;

/** Maps OpenWeather condition + temperature to pet mood / scene */
export function getWeatherMood(weather: WeatherData): WeatherMood {
  const main = weather.main.toLowerCase();

  if (main.includes("thunder")) return "storm";
  if (main.includes("rain") || main.includes("drizzle")) return "rainy";
  if (main.includes("snow")) return "cold";
  if (
    main.includes("mist") ||
    main.includes("fog") ||
    main.includes("haze") ||
    main.includes("smoke")
  ) {
    return "foggy";
  }
  if (main.includes("cloud")) return "cloudy";
  if (weather.temp <= COLD_THRESHOLD_C) return "cold";
  if (main.includes("clear")) return "sunny";

  return "cloudy";
}

/** Cozy daily suggestions keyed by mood + time */
export function getSuggestion(
  mood: WeatherMood,
  timeOfDay: TimeOfDay,
  temp: number
): string {
  const moodSuggestions: Record<WeatherMood, string[]> = {
    sunny: [
      "Perfect day for lemonade!",
      "Perfect weather for a walk!",
      "Stay hydrated today!",
      "Don't forget sunscreen, friend!",
    ],
    rainy: [
      "Grab an umbrella!",
      "Take a cozy nap!",
      "Time for fluffy socks!",
      "Hot tea weather!",
    ],
    cold: [
      "Hot chocolate weather!",
      "Time for fluffy socks!",
      "Snuggle up with a blanket!",
      "Layer up and stay warm!",
    ],
    cloudy: [
      "A calm day for journaling!",
      "Perfect for a gentle stroll!",
      "Take a cozy nap!",
      "Soft clouds, soft vibes!",
    ],
    storm: [
      "Stay safe indoors today!",
      "Cozy up with a good book!",
      "Maybe skip the outdoor plans!",
      "You're doing great — stay warm!",
    ],
    foggy: [
      "Move slowly and stay visible!",
      "Mystical morning energy!",
      "Perfect for quiet reflection!",
      "Warm drink recommended!",
    ],
  };

  const timeSuggestions: Record<TimeOfDay, string[]> = {
    morning: ["Good morning, sunshine!", "Start the day with a stretch!"],
    afternoon: ["Stay hydrated today!", "Midday snack break?"],
    evening: ["Wind down with something cozy!", "Golden hour magic!"],
    night: ["Sweet dreams soon!", "Pajama mode activated!"],
  };

  const pool = [...moodSuggestions[mood], ...timeSuggestions[timeOfDay]];
  const index = Math.abs(temp + mood.length) % pool.length;
  return pool[index];
}

/** Auto outfit from weather when user hasn't manually overridden */
export function getAutoOutfit(
  mood: WeatherMood,
  timeOfDay: TimeOfDay
): Partial<OutfitState> {
  const outfit: Partial<OutfitState> = {
    raincoat: false,
    sweater: false,
    sunglasses: false,
    pajamas: false,
    nightcap: false,
  };

  switch (mood) {
    case "sunny":
      outfit.sunglasses = true;
      break;
    case "rainy":
      outfit.raincoat = true;
      break;
    case "cold":
      outfit.sweater = true;
      break;
    case "storm":
      outfit.raincoat = true;
      break;
    default:
      break;
  }

  if (timeOfDay === "night") {
    outfit.pajamas = true;
    outfit.nightcap = true;
    outfit.sunglasses = false;
  }

  return outfit;
}

/** Hourly "vibe" labels for the vibe section (time-based, no hourly API) */
export function getHourlyVibes(
  timeOfDay: TimeOfDay,
  mood: WeatherMood
): { label: string; emoji: string; active: boolean }[] {
  const slots = [
    { label: "Morning", emoji: "🌅", key: "morning" as TimeOfDay },
    { label: "Afternoon", emoji: "☀️", key: "afternoon" as TimeOfDay },
    { label: "Evening", emoji: "🌇", key: "evening" as TimeOfDay },
    { label: "Night", emoji: "🌙", key: "night" as TimeOfDay },
  ];

  const moodEmoji: Record<WeatherMood, string> = {
    sunny: "✨",
    rainy: "🌧️",
    cold: "❄️",
    cloudy: "☁️",
    storm: "⛈️",
    foggy: "🌫️",
  };

  return slots.map((s) => ({
    label: s.label,
    emoji: s.key === timeOfDay ? moodEmoji[mood] : s.emoji,
    active: s.key === timeOfDay,
  }));
}

export function getMoodLabel(mood: WeatherMood): string {
  const labels: Record<WeatherMood, string> = {
    sunny: "Sunny & Happy",
    rainy: "Rainy & Cozy",
    cold: "Chilly Snuggles",
    cloudy: "Sleepy Clouds",
    storm: "Stormy Scared",
    foggy: "Misty Calm",
  };
  return labels[mood];
}
