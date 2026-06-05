"use client";

import { motion } from "framer-motion";
import type { WeatherMood } from "@/types/weather";

interface WeatherEffectsProps {
  mood: WeatherMood;
  shake?: boolean;
}

export function WeatherEffects({ mood, shake = false }: WeatherEffectsProps) {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      animate={shake ? { x: [0, -4, 4, -3, 3, 0] } : {}}
      transition={{ duration: 0.4 }}
    >
      {mood === "rainy" && <RainEffect />}
      {mood === "storm" && (
        <>
          <RainEffect intensity={1.4} />
          <LightningEffect />
        </>
      )}
      {mood === "cold" && <SnowEffect />}
      {mood === "sunny" && <SparkleEffect />}
      {mood === "cloudy" && <DriftClouds />}
      {mood === "foggy" && <FogEffect />}
    </motion.div>
  );
}

function RainEffect({ intensity = 1 }: { intensity?: number }) {
  const count = Math.floor(40 * intensity);
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-0.5 rounded-full bg-sky-300/70"
          style={{
            left: `${(i * 97) % 100}%`,
            height: 12 + (i % 3) * 4,
            top: -20,
          }}
          animate={{ y: ["0vh", "105vh"], opacity: [0, 0.8, 0] }}
          transition={{
            duration: 0.6 + (i % 5) * 0.1,
            repeat: Infinity,
            delay: (i % 20) * 0.05,
            ease: "linear",
          }}
        />
      ))}
    </>
  );
}

function SnowEffect() {
  return (
    <>
      {Array.from({ length: 35 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/90"
          style={{
            width: 4 + (i % 4),
            height: 4 + (i % 4),
            left: `${(i * 31) % 100}%`,
            top: -10,
          }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, (i % 2 === 0 ? 20 : -20), 0],
          }}
          transition={{
            duration: 4 + (i % 4),
            repeat: Infinity,
            delay: i * 0.12,
            ease: "linear",
          }}
        />
      ))}
    </>
  );
}

function SparkleEffect() {
  return (
    <>
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-yellow-200"
          style={{
            left: `${(i * 41) % 100}%`,
            top: `${(i * 29) % 70}%`,
            fontSize: 10 + (i % 3) * 4,
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.25,
          }}
        >
          ✦
        </motion.span>
      ))}
    </>
  );
}

function DriftClouds() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute text-4xl opacity-40"
          style={{ top: `${20 + i * 15}%` }}
          animate={{ x: ["-10%", "110%"] }}
          transition={{
            duration: 30 + i * 10,
            repeat: Infinity,
            ease: "linear",
            delay: i * 5,
          }}
        >
          ☁️
        </motion.div>
      ))}
    </>
  );
}

function FogEffect() {
  return (
    <motion.div
      className="absolute inset-0 bg-white/20 backdrop-blur-[2px]"
      animate={{ opacity: [0.3, 0.5, 0.3] }}
      transition={{ duration: 5, repeat: Infinity }}
    />
  );
}

function LightningEffect() {
  return (
    <motion.div
      className="absolute inset-0 bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0, 0.7, 0, 0, 0.5, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        times: [0, 0.7, 0.72, 0.74, 0.9, 0.92, 1],
      }}
    />
  );
}
