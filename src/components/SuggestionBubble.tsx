"use client";

import { motion, AnimatePresence } from "framer-motion";

interface SuggestionBubbleProps {
  text: string;
}

export function SuggestionBubble({ text }: SuggestionBubbleProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={text}
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.9 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="relative mx-auto max-w-xs"
      >
        <div className="glass-card rounded-3xl px-5 py-4 text-center shadow-lg">
          <p className="font-display text-sm font-semibold leading-relaxed text-slate-700 dark:text-slate-100">
            {text}
          </p>
        </div>
        {/* Speech bubble tail */}
        <div className="mx-auto -mt-1 h-0 w-0 border-l-[10px] border-r-[10px] border-t-[12px] border-l-transparent border-r-transparent border-t-white/60 dark:border-t-white/20" />
      </motion.div>
    </AnimatePresence>
  );
}
