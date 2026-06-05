import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OutfitKey, OutfitState } from "@/types/weather";

export type AmbientSound = "none" | "rain" | "birds" | "wind";

interface PetStore {
  outfits: OutfitState;
  manualOverride: boolean;
  soundEnabled: boolean;
  ambientSound: AmbientSound;
  toggleOutfit: (key: OutfitKey) => void;
  setOutfits: (partial: Partial<OutfitState>) => void;
  clearManualOverride: () => void;
  setManualOverride: (value: boolean) => void;
  toggleSound: () => void;
  setAmbientSound: (sound: AmbientSound) => void;
}

const defaultOutfits: OutfitState = {
  raincoat: false,
  sweater: false,
  sunglasses: false,
  pajamas: false,
  nightcap: false,
};

export const usePetStore = create<PetStore>()(
  persist(
    (set) => ({
      outfits: { ...defaultOutfits },
      manualOverride: false,
      soundEnabled: false,
      ambientSound: "none",

      toggleOutfit: (key) =>
        set((state) => ({
          manualOverride: true,
          outfits: { ...state.outfits, [key]: !state.outfits[key] },
        })),

      setOutfits: (partial) =>
        set((state) => ({
          outfits: { ...state.outfits, ...partial },
        })),

      clearManualOverride: () =>
        set({ manualOverride: false, outfits: { ...defaultOutfits } }),

      setManualOverride: (value) => set({ manualOverride: value }),

      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

      setAmbientSound: (ambientSound) => set({ ambientSound }),
    }),
    {
      name: "virtual-pet-weather-storage",
      partialize: (state) => ({
        outfits: state.outfits,
        manualOverride: state.manualOverride,
        soundEnabled: state.soundEnabled,
        ambientSound: state.ambientSound,
      }),
    }
  )
);
