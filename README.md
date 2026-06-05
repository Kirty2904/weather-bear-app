# Virtual Pet Weather App

A cozy, kawaii-style weather companion for **Muradnagar, India**. Your virtual pet **Mochi** reacts to live weather with outfits, animations, and daily suggestions — built with Next.js, Tailwind CSS, and Framer Motion.

![Stack](https://img.shields.io/badge/Next.js-16-black) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0055)

## Features

- **Dynamic virtual pet** — mood, outfit, and animations change with weather (sunny, rain, cold, clouds, storms)
- **Dress-up wardrobe** — toggle raincoat, sweater, sunglasses, pajamas, nightcap (saved in `localStorage`)
- **Time-based backgrounds** — morning, afternoon, evening, and night gradients
- **Cute suggestions** — speech bubbles with cozy tips
- **Glassmorphism UI** — pastel palette, particles, rain, snow, lightning
- **Ambient sounds** — rain, birds, and wind via Web Audio (toggle on/off)
- **Loading & error states** — skeleton UI and retry button

## Quick Start

### 1. Prerequisites

- [Node.js](https://nodejs.org/) 18+
- Free [OpenWeatherMap](https://openweathermap.org/api) API key

### 2. Install

```bash
cd weather
npm install
```

### 3. Environment

Copy the example env file and add your API key:

```bash
copy .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_WEATHER_API_KEY=your_actual_api_key_here
```

> New OpenWeather keys can take **10–15 minutes** to activate.

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Production build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/weather/route.ts   # Server proxy for OpenWeatherMap
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AppShell.tsx           # Main layout & state wiring
│   ├── Pet.tsx                # CSS animated bear pet
│   ├── WeatherCard.tsx
│   ├── OutfitPanel.tsx
│   ├── BackgroundScene.tsx
│   ├── SuggestionBubble.tsx
│   ├── WeatherEffects.tsx     # Rain, snow, sparkles, lightning
│   ├── HourlyVibe.tsx
│   ├── AmbientSound.tsx
│   ├── LoadingSkeleton.tsx
│   └── ErrorState.tsx
├── hooks/
│   ├── useWeather.ts
│   └── useTimeOfDay.ts
├── services/
│   └── weather.ts             # Reusable OpenWeatherMap client
├── store/
│   └── petStore.ts            # Zustand + localStorage
├── types/
│   └── weather.ts
└── utils/
    ├── weatherMood.ts
    └── timeOfDay.ts
```

## How It Works

1. **`services/weather.ts`** fetches current weather for `Muradnagar,IN` (metric units).
2. **`/api/weather`** runs the fetch on the server (avoids browser CORS issues).
3. **`utils/weatherMood.ts`** maps conditions to pet moods and auto-outfits.
4. **`usePetStore`** persists manual wardrobe choices; weather auto-dress applies when override is off.
5. **`BackgroundScene`** + **`WeatherEffects`** render time- and weather-based visuals.

## Customization

| What to change | Where |
|----------------|--------|
| City | `src/services/weather.ts` → `CITY`, `COUNTRY` |
| Cold threshold | `src/utils/weatherMood.ts` → `COLD_THRESHOLD_C` |
| Suggestions | `src/utils/weatherMood.ts` → `getSuggestion()` |
| Colors / glass | `src/app/globals.css` |

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)
- [Zustand](https://zustand.docs.pmnd.rs/)

## License

MIT — build something cozy!
