"use client";

import { motion } from "framer-motion";
import type { TimeOfDay, WeatherMood } from "@/types/weather";
import { getHourlyVibes } from "@/utils/weatherMood";

interface HourlyVibeProps {
  timeOfDay: TimeOfDay;
  mood: WeatherMood;
}

export function HourlyVibe({ timeOfDay, mood }: HourlyVibeProps) {
  const vibes = getHourlyVibes(timeOfDay, mood);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-3xl p-4"
    >
      <h3 className="font-display mb-3 text-sm font-bold text-slate-700 dark:text-slate-100">
        Today&apos;s Vibe
      </h3>
      <div className="grid grid-cols-4 gap-2">
        {vibes.map((v) => (
          <motion.div
            key={v.label}
            className={`flex flex-col items-center rounded-2xl py-2 text-center transition-all ${
              v.active
                ? "bg-white/70 shadow-md ring-2 ring-violet-300 dark:bg-white/15"
                : "bg-white/30 dark:bg-white/5"
            }`}
            animate={v.active ? { y: [0, -3, 0] } : {}}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-xl">{v.emoji}</span>
            <span className="mt-1 text-[10px] font-medium text-slate-600 dark:text-slate-300">
              {v.label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
