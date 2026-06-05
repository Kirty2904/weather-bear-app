import { NextResponse } from "next/server";
import { fetchCurrentWeather } from "@/services/weather";

/** Server proxy so the API key stays off the client bundle when desired */
export async function GET() {
  const data = await fetchCurrentWeather();
  return NextResponse.json(data);
}
