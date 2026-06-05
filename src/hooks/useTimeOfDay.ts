"use client";

import { useEffect, useState } from "react";
import { getTimeOfDay } from "@/utils/timeOfDay";
import type { TimeOfDay } from "@/types/weather";

/** Updates time-of-day every minute for background sync */
export function useTimeOfDay(): TimeOfDay {
  // Fixed initial value so SSR HTML matches the client's first render
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("afternoon");

  useEffect(() => {
    const tick = () => setTimeOfDay(getTimeOfDay());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return timeOfDay;
}
