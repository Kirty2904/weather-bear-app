"use client";

import { motion } from "framer-motion";
import type { OutfitState, WeatherMood } from "@/types/weather";

interface PetProps {
  mood: WeatherMood;
  outfits: OutfitState;
}

export function Pet({ mood, outfits }: PetProps) {
  const isSleeping = mood === "rainy" || mood === "cloudy";
  const isScared = mood === "storm";
  const isCold = mood === "cold";
  const isHappy = mood === "sunny";

  return (
    <motion.div
      className="relative mx-auto flex h-64 w-64 items-end justify-center sm:h-72 sm:w-72"
      animate={{
        y: isSleeping ? [0, 2, 0] : [0, -8, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: isSleeping ? 3 : 2.5,
        ease: "easeInOut",
      }}
    >
      {/* Blanket for rainy sleep */}
      {(mood === "rainy" || outfits.pajamas) && (
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          className="absolute bottom-8 z-20 h-20 w-36 origin-bottom rounded-t-3xl bg-gradient-to-t from-pink-300 to-rose-200 shadow-inner"
        />
      )}

      {/* Umbrella */}
      {(mood === "rainy" || outfits.raincoat) && mood !== "sunny" && (
        <motion.div
          className="absolute -top-4 right-4 z-30"
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="h-2 w-16 rounded-full bg-rose-400" />
          <div className="mx-auto h-1 w-1 bg-amber-800" />
        </motion.div>
      )}

      <motion.div
        className="relative"
        animate={
          isScared
            ? { x: [0, -3, 3, -2, 2, 0] }
            : isCold
              ? { x: [0, -2, 2, -2, 0] }
              : {}
        }
        transition={{ repeat: isScared || isCold ? Infinity : 0, duration: 0.5 }}
      >
        {/* Tail */}
        <motion.div
          className="absolute -left-6 bottom-16 h-10 w-10 rounded-full bg-amber-700/90"
          style={{ borderBottomLeftRadius: "60%" }}
          animate={
            isHappy
              ? { rotate: [-15, 15, -15] }
              : isSleeping
                ? { rotate: -30 }
                : { rotate: 0 }
          }
          transition={
            isHappy
              ? { repeat: Infinity, duration: 0.4 }
              : { duration: 0.3 }
          }
        />

        {/* Body */}
        <div className="relative z-10 h-28 w-32 rounded-[45%] bg-gradient-to-b from-amber-600 to-amber-800 shadow-lg">
          {/* Belly patch */}
          <div className="absolute left-1/2 top-6 h-16 w-20 -translate-x-1/2 rounded-full bg-amber-300/80" />

          {/* Sweater */}
          {outfits.sweater && (
            <motion.div
              layout
              className="absolute inset-x-2 top-4 bottom-2 rounded-3xl bg-rose-400/90"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <div className="mt-6 flex justify-center gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-4 w-1 rounded-full bg-rose-600/50" />
                ))}
              </div>
            </motion.div>
          )}

          {/* Raincoat */}
          {outfits.raincoat && !outfits.sweater && (
            <motion.div
              layout
              className="absolute inset-x-1 top-3 bottom-1 rounded-3xl bg-yellow-400/85"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            />
          )}

          {/* Pajamas stripes */}
          {outfits.pajamas && (
            <div className="absolute inset-x-3 top-8 bottom-4 overflow-hidden rounded-2xl opacity-60">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`mb-1 h-2 w-full rounded ${i % 2 ? "bg-violet-300" : "bg-purple-400"}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Head */}
        <motion.div
          className="absolute -top-20 left-1/2 z-20 h-28 w-32 -translate-x-1/2"
          animate={isSleeping ? { rotate: [0, 3, 0] } : {}}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          {/* Ears */}
          <div className="absolute -left-1 top-2 h-12 w-12 rotate-[-25deg] rounded-full bg-amber-700" />
          <div className="absolute -right-1 top-2 h-12 w-12 rotate-[25deg] rounded-full bg-amber-700" />
          <div className="absolute left-2 top-6 h-7 w-7 rotate-[-25deg] rounded-full bg-amber-500" />
          <div className="absolute right-2 top-6 h-7 w-7 rotate-[25deg] rounded-full bg-amber-500" />

          {/* Face */}
          <div className="absolute inset-0 rounded-[48%] bg-gradient-to-b from-amber-500 to-amber-700 shadow-md">
            {/* Snout */}
            <div className="absolute bottom-6 left-1/2 h-10 w-14 -translate-x-1/2 rounded-full bg-amber-300">
              <div className="absolute left-1/2 top-3 h-2.5 w-3 -translate-x-1/2 rounded-full bg-amber-900" />
            </div>

            {/* Eyes */}
            <PetEyes sleeping={isSleeping} scared={isScared} />

            {/* Blush */}
            <div className="absolute bottom-10 left-4 h-3 w-5 rounded-full bg-rose-300/60" />
            <div className="absolute bottom-10 right-4 h-3 w-5 rounded-full bg-rose-300/60" />

            {/* Mouth */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
              animate={isHappy ? { scaleY: [1, 1.2, 1] } : {}}
            >
              {isScared ? (
                <span className="text-lg">😮</span>
              ) : isSleeping ? (
                <span className="text-sm text-amber-900">zzz</span>
              ) : (
                <div className="h-2 w-4 rounded-b-full border-b-2 border-amber-900" />
              )}
            </motion.div>
          </div>

          {/* Nightcap */}
          {outfits.nightcap && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute -top-6 left-1/2 -translate-x-1/2"
            >
              <div className="h-14 w-14 rounded-t-full bg-indigo-400" />
              <div className="absolute -right-2 top-6 h-6 w-6 rounded-full bg-indigo-300" />
            </motion.div>
          )}

          {/* Sunglasses */}
          {outfits.sunglasses && (
            <motion.div
              layout
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              className="absolute top-10 left-1/2 flex -translate-x-1/2 gap-1"
            >
              <div className="h-5 w-7 rounded-md bg-slate-900" />
              <div className="h-5 w-7 rounded-md bg-slate-900" />
              <div className="absolute top-2 left-1/2 h-0.5 w-3 -translate-x-1/2 bg-slate-900" />
            </motion.div>
          )}

          {/* Scarf for cold */}
          {isCold && outfits.sweater && (
            <motion.div
              className="absolute -bottom-2 left-1/2 z-30 -translate-x-1/2"
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div className="h-4 w-20 rounded-full bg-red-400" />
              <div className="ml-12 -mt-1 h-8 w-4 rounded-b-full bg-red-500" />
            </motion.div>
          )}
        </motion.div>

        {/* Paws */}
        <div className="absolute -bottom-2 left-4 h-8 w-10 rounded-full bg-amber-800" />
        <div className="absolute -bottom-2 right-4 h-8 w-10 rounded-full bg-amber-800" />
      </motion.div>
    </motion.div>
  );
}

function PetEyes({
  sleeping,
  scared,
}: {
  sleeping: boolean;
  scared: boolean;
}) {
  if (sleeping) {
    return (
      <>
        <div className="absolute top-11 left-7 h-1 w-5 rounded-full bg-amber-900" />
        <div className="absolute top-11 right-7 h-1 w-5 rounded-full bg-amber-900" />
      </>
    );
  }

  return (
    <>
      <motion.div
        className="absolute top-10 left-8 h-4 w-4 rounded-full bg-amber-900"
        animate={
          scared
            ? { scaleY: [1, 1.3, 1] }
            : { scaleY: [1, 0.1, 1] }
        }
        transition={
          scared
            ? { repeat: Infinity, duration: 0.3 }
            : { repeat: Infinity, duration: 4, repeatDelay: 2 }
        }
      >
        <div className="absolute left-1 top-0.5 h-1.5 w-1.5 rounded-full bg-white" />
      </motion.div>
      <motion.div
        className="absolute top-10 right-8 h-4 w-4 rounded-full bg-amber-900"
        animate={
          scared
            ? { scaleY: [1, 1.3, 1] }
            : { scaleY: [1, 0.1, 1] }
        }
        transition={
          scared
            ? { repeat: Infinity, duration: 0.3 }
            : { repeat: Infinity, duration: 4, repeatDelay: 2 }
        }
      >
        <div className="absolute left-1 top-0.5 h-1.5 w-1.5 rounded-full bg-white" />
      </motion.div>
    </>
  );
}
