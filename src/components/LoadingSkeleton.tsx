"use client";

import { motion } from "framer-motion";

export function LoadingSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex min-h-[70vh] flex-col items-center justify-center gap-8 px-4"
    >
      <div className="relative">
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="h-32 w-32 rounded-full bg-white/30 backdrop-blur-md"
        />
        <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-br from-pink-200/50 to-sky-200/50" />
      </div>
      <p className="font-display text-lg text-white/80">
        Waking up your pet buddy...
      </p>
      <div className="grid w-full max-w-md gap-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-14 animate-pulse rounded-3xl bg-white/20 backdrop-blur-sm"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </motion.div>
  );
}
