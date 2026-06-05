"use client";

import { motion } from "framer-motion";
import {
  Glasses,
  Moon,
  Shirt,
  Star,
  Umbrella,
} from "lucide-react";
import type { OutfitKey } from "@/types/weather";
import { usePetStore } from "@/store/petStore";

const outfitItems: {
  key: OutfitKey;
  label: string;
  icon: React.ReactNode;
  color: string;
}[] = [
  {
    key: "raincoat",
    label: "Raincoat",
    icon: <Umbrella className="h-4 w-4" />,
    color: "from-yellow-300 to-amber-400",
  },
  {
    key: "sweater",
    label: "Sweater",
    icon: <Shirt className="h-4 w-4" />,
    color: "from-rose-300 to-pink-400",
  },
  {
    key: "sunglasses",
    label: "Sunglasses",
    icon: <Glasses className="h-4 w-4" />,
    color: "from-slate-600 to-slate-800",
  },
  {
    key: "pajamas",
    label: "Pajamas",
    icon: <Moon className="h-4 w-4" />,
    color: "from-violet-300 to-purple-400",
  },
  {
    key: "nightcap",
    label: "Nightcap",
    icon: <Star className="h-4 w-4" />,
    color: "from-indigo-300 to-blue-400",
  },
];

export function OutfitPanel() {
  const { outfits, toggleOutfit, manualOverride, clearManualOverride } =
    usePetStore();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card rounded-3xl p-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold text-slate-700 dark:text-slate-100">
          Wardrobe
        </h3>
        {manualOverride && (
          <button
            onClick={clearManualOverride}
            className="text-xs text-violet-600 underline dark:text-violet-300"
          >
            Reset to weather
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
        {outfitItems.map((item) => {
          const active = outfits[item.key];
          return (
            <motion.button
              key={item.key}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => toggleOutfit(item.key)}
              className={`flex flex-col items-center gap-1 rounded-2xl border-2 px-2 py-3 transition-all ${
                active
                  ? `border-white bg-gradient-to-br ${item.color} text-white shadow-md`
                  : "border-white/40 bg-white/30 text-slate-600 dark:bg-white/5 dark:text-slate-300"
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-semibold sm:text-xs">
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
