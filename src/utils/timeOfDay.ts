import type { TimeOfDay } from "@/types/weather";

/** Muradnagar, India — all sun times shown in this zone */
export const MURADNAGAR_TZ = "Asia/Kolkata";

/** Hour (0–23) in Muradnagar — same on server and client */
export function getMuradnagarHour(date: Date = new Date()): number {
  return Number(
    date.toLocaleString("en-GB", {
      timeZone: MURADNAGAR_TZ,
      hour: "numeric",
      hour12: false,
    })
  );
}

/** Derives time-of-day bucket from Muradnagar clock for background gradients */
export function getTimeOfDay(date: Date = new Date()): TimeOfDay {
  const hour = getMuradnagarHour(date);

  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 11 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 20) return "evening";
  return "night";
}

/** Stable 12h clock string (avoids Node vs browser locale differences) */
export function formatMuradnagarTime(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: MURADNAGAR_TZ,
  }).formatToParts(date);

  const hour = parts.find((p) => p.type === "hour")?.value ?? "00";
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
  const period = (
    parts.find((p) => p.type === "dayPeriod")?.value ?? ""
  ).toUpperCase();

  return `${hour}:${minute} ${period}`;
}

export function formatTime(date: Date = new Date()): string {
  return formatMuradnagarTime(date);
}

export function formatSunTime(unixSeconds: number): string {
  return formatMuradnagarTime(new Date(unixSeconds * 1000));
}

/** Unix timestamp for a given clock time on a calendar day in Muradnagar (IST) */
export function unixAtMuradnagarTime(
  hour: number,
  minute: number,
  day: Date = new Date()
): number {
  const ymd = day.toLocaleDateString("en-CA", { timeZone: MURADNAGAR_TZ });
  const h = String(hour).padStart(2, "0");
  const m = String(minute).padStart(2, "0");
  return Math.floor(new Date(`${ymd}T${h}:${m}:00+05:30`).getTime() / 1000);
}

/** Approximate sunrise/sunset for Muradnagar by month (demo data only) */
export function getMuradnagarSunTimes(day: Date = new Date()): {
  sunrise: number;
  sunset: number;
} {
  const month = Number(
    day.toLocaleDateString("en-US", {
      timeZone: MURADNAGAR_TZ,
      month: "numeric",
    })
  );
  const times: Record<number, [number, number, number, number]> = {
    1: [7, 12, 17, 35],
    2: [6, 55, 18, 0],
    3: [6, 30, 18, 25],
    4: [5, 55, 18, 45],
    5: [5, 30, 19, 5],
    6: [5, 23, 19, 8],
    7: [5, 28, 19, 10],
    8: [5, 40, 18, 55],
    9: [6, 0, 18, 25],
    10: [6, 15, 17, 50],
    11: [6, 40, 17, 25],
    12: [7, 5, 17, 20],
  };
  const [srH, srM, ssH, ssM] = times[month] ?? times[6];
  return {
    sunrise: unixAtMuradnagarTime(srH, srM, day),
    sunset: unixAtMuradnagarTime(ssH, ssM, day),
  };
}
