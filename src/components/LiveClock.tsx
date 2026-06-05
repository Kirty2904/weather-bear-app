"use client";

import { useEffect, useState } from "react";
import { formatMuradnagarTime } from "@/utils/timeOfDay";

interface LiveClockProps {
  className?: string;
}

/** Renders Muradnagar time after mount to avoid SSR/client clock mismatches */
export function LiveClock({ className }: LiveClockProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatMuradnagarTime());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return <p className={className}>{time ?? "—"}</p>;
}
