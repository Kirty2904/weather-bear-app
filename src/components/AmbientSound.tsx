"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CloudRain, Music, Volume2, VolumeX, Wind } from "lucide-react";
import { usePetStore, type AmbientSound as SoundType } from "@/store/petStore";
import type { WeatherMood } from "@/types/weather";

interface AmbientSoundProps {
  mood: WeatherMood;
}

/** Web Audio–based ambient loops (no external files needed) */
export function AmbientSoundToggle({ mood }: AmbientSoundProps) {
  const { soundEnabled, toggleSound, ambientSound, setAmbientSound } =
    usePetStore();
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);

  const moodDefault: SoundType =
    mood === "rainy" || mood === "storm"
      ? "rain"
      : mood === "sunny"
        ? "birds"
        : mood === "cold" || mood === "cloudy"
          ? "wind"
          : "none";

  useEffect(() => {
    if (!soundEnabled) {
      stopAudio(ctxRef, nodesRef);
      return;
    }

    const type = ambientSound === "none" ? moodDefault : ambientSound;
    if (type === "none") return;

    const ctx = new AudioContext();
    ctxRef.current = ctx;
    const nodes: AudioNode[] = [];
    nodesRef.current = nodes;

    const gain = ctx.createGain();
    gain.gain.value = 0.08;
    gain.connect(ctx.destination);
    nodes.push(gain);

    if (type === "rain") {
      const bufferSize = 2 * ctx.sampleRate;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 800;
      source.connect(filter);
      filter.connect(gain);
      source.start();
      nodes.push(source, filter);
    }

    if (type === "wind") {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = 80;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.2;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 30;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      osc.connect(gain);
      osc.start();
      lfo.start();
      nodes.push(osc, lfo, lfoGain);
    }

    if (type === "birds") {
      const chirp = () => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.frequency.value = 1800 + Math.random() * 800;
        g.gain.value = 0.04;
        o.connect(g);
        g.connect(gain);
        o.start();
        o.stop(ctx.currentTime + 0.08);
        nodes.push(o, g);
      };
      const interval = setInterval(
        () => chirp(),
        800 + Math.random() * 1200
      );
      return () => {
        clearInterval(interval);
        stopAudio(ctxRef, nodesRef);
      };
    }

    return () => stopAudio(ctxRef, nodesRef);
  }, [soundEnabled, ambientSound, moodDefault]);

  const sounds: { id: SoundType; icon: React.ReactNode; label: string }[] = [
    { id: "rain", icon: <CloudRain className="h-3.5 w-3.5" />, label: "Rain" },
    { id: "birds", icon: <Music className="h-3.5 w-3.5" />, label: "Birds" },
    { id: "wind", icon: <Wind className="h-3.5 w-3.5" />, label: "Wind" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={toggleSound}
        className="glass-card flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-100"
        aria-label={soundEnabled ? "Mute ambient sound" : "Play ambient sound"}
      >
        {soundEnabled ? (
          <Volume2 className="h-4 w-4 text-violet-500" />
        ) : (
          <VolumeX className="h-4 w-4" />
        )}
        Ambient
      </motion.button>
      {soundEnabled &&
        sounds.map((s) => (
          <button
            key={s.id}
            onClick={() => setAmbientSound(s.id)}
            className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[10px] font-medium transition ${
              (ambientSound === "none" ? moodDefault : ambientSound) === s.id
                ? "bg-violet-400 text-white"
                : "bg-white/40 text-slate-600 dark:bg-white/10 dark:text-slate-300"
            }`}
          >
            {s.icon}
            {s.label}
          </button>
        ))}
    </div>
  );
}

function stopAudio(
  ctxRef: React.RefObject<AudioContext | null>,
  nodesRef: React.RefObject<AudioNode[]>
) {
  nodesRef.current?.forEach((n) => {
    try {
      if ("stop" in n && typeof n.stop === "function") n.stop();
    } catch {
      /* already stopped */
    }
  });
  nodesRef.current = [];
  ctxRef.current?.close().catch(() => {});
  ctxRef.current = null;
}
