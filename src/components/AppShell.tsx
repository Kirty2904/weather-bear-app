"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWeather } from "@/hooks/useWeather";
import { useTimeOfDay } from "@/hooks/useTimeOfDay";
import { usePetStore } from "@/store/petStore";
import {
  getAutoOutfit,
  getSuggestion,
  getWeatherMood,
} from "@/utils/weatherMood";
import { BackgroundScene } from "./BackgroundScene";
import { LiveClock } from "./LiveClock";
import { WeatherEffects } from "./WeatherEffects";
import { Pet } from "./Pet";
import { WeatherCard } from "./WeatherCard";
import { OutfitPanel } from "./OutfitPanel";
import { SuggestionBubble } from "./SuggestionBubble";
import { HourlyVibe } from "./HourlyVibe";
import { AmbientSoundToggle } from "./AmbientSound";
import { LoadingSkeleton } from "./LoadingSkeleton";

export function AppShell() {
  const { weather, loading } = useWeather();
  const timeOfDay = useTimeOfDay();
  const { outfits, manualOverride } = usePetStore();

  const mood = weather ? getWeatherMood(weather) : "cloudy";
  const suggestion = weather
    ? getSuggestion(mood, timeOfDay, weather.temp)
    : "Checking the skies...";

  // Auto outfits from weather; wardrobe toggles override via manualOverride
  const displayOutfits = useMemo(() => {
    if (manualOverride) return outfits;
    return {
      raincoat: false,
      sweater: false,
      sunglasses: false,
      pajamas: false,
      nightcap: false,
      ...getAutoOutfit(mood, timeOfDay),
    };
  }, [manualOverride, outfits, mood, timeOfDay]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BackgroundScene timeOfDay={timeOfDay} mood={mood} />
      <WeatherEffects mood={mood} shake={mood === "storm"} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mx-auto max-w-6xl px-4 py-6 pb-12 sm:px-6 lg:px-8"
      >
        {/* Header */}
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-white drop-shadow-md sm:text-3xl">
              Virtual Pet Weather
            </h1>
            <LiveClock className="text-sm text-white/80" />
          </div>
          <AmbientSoundToggle mood={mood} />
        </header>

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div key="loading" exit={{ opacity: 0 }}>
              <LoadingSkeleton />
            </motion.div>
          )}

          {!loading && weather && (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="grid gap-6 lg:grid-cols-[1fr_1.2fr_1fr]"
            >
              {/* Left column — weather */}
              <div className="flex flex-col gap-4 lg:order-1">
                <WeatherCard weather={weather} />
                <HourlyVibe timeOfDay={timeOfDay} mood={mood} />
              </div>

              {/* Center — pet */}
              <div className="flex flex-col items-center justify-center gap-4 lg:order-2">
                <SuggestionBubble text={suggestion} />
                <Pet mood={mood} outfits={displayOutfits} />
                <p className="font-display text-center text-xs text-white/70">
                  Meet Mochi — your weather buddy in Muradnagar
                </p>
              </div>

              {/* Right — wardrobe */}
              <div className="lg:order-3">
                <OutfitPanel />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.main>
    </div>
  );
}
