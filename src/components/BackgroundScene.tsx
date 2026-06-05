"use client";

import { motion } from "framer-motion";
import type { TimeOfDay, WeatherMood } from "@/types/weather";

interface BackgroundSceneProps {
  timeOfDay: TimeOfDay;
  mood: WeatherMood;
}

const gradients: Record<TimeOfDay, string> = {
  morning:
    "from-amber-200 via-peach-200 to-sky-300 dark:from-amber-900/40 dark:via-orange-900/30 dark:to-indigo-900",
  afternoon:
    "from-sky-300 via-blue-200 to-cyan-200 dark:from-sky-900 dark:via-blue-900 dark:to-indigo-950",
  evening:
    "from-orange-300 via-pink-300 to-violet-400 dark:from-orange-900/50 dark:via-purple-900 dark:to-indigo-950",
  night:
    "from-indigo-900 via-violet-950 to-slate-950 dark:from-slate-950 dark:via-indigo-950 dark:to-black",
};

const moodOverlay: Partial<Record<WeatherMood, string>> = {
  sunny: "bg-yellow-200/20",
  rainy: "bg-slate-500/30",
  storm: "bg-slate-700/40",
  cold: "bg-blue-200/25",
  cloudy: "bg-slate-300/25",
  foggy: "bg-slate-400/35",
};

export function BackgroundScene({ timeOfDay, mood }: BackgroundSceneProps) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        key={`${timeOfDay}-${mood}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className={`absolute inset-0 bg-gradient-to-b ${gradients[timeOfDay]}`}
      />
      <div
        className={`absolute inset-0 transition-colors duration-1000 ${moodOverlay[mood] ?? ""}`}
      />

      {/* Floating decorative clouds */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/40 blur-sm dark:bg-white/10"
          style={{
            width: 80 + i * 30,
            height: 40 + i * 10,
            top: `${10 + i * 18}%`,
            left: `${-10 + i * 25}%`,
          }}
          animate={{ x: ["0%", "120vw"], opacity: [0.3, 0.6, 0.3] }}
          transition={{
            duration: 25 + i * 8,
            repeat: Infinity,
            ease: "linear",
            delay: i * 3,
          }}
        />
      ))}

      {/* Night stars */}
      {timeOfDay === "night" &&
        [...Array(30)].map((_, i) => (
          <motion.span
            key={`star-${i}`}
            className="absolute h-1 w-1 rounded-full bg-white"
            style={{
              top: `${(i * 17) % 80}%`,
              left: `${(i * 23) % 100}%`,
            }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.3, 1] }}
            transition={{
              duration: 2 + (i % 3),
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}

      {/* Morning / evening sun or moon */}
      <motion.div
        className={`absolute rounded-full blur-sm ${
          timeOfDay === "night"
            ? "right-[12%] top-[10%] h-16 w-16 bg-slate-100 shadow-[0_0_40px_rgba(255,255,255,0.4)]"
            : "left-[10%] top-[12%] h-20 w-20 bg-yellow-200 shadow-[0_0_60px_rgba(253,224,71,0.6)]"
        }`}
        animate={
          timeOfDay === "night"
            ? { y: [0, -5, 0] }
            : { scale: [1, 1.05, 1], rotate: [0, 5, 0] }
        }
        transition={{ repeat: Infinity, duration: 6 }}
      />
    </div>
  );
}
