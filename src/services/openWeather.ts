// Servicio para obtener el clima actual desde Open-Meteo (sin API key)
import type { Coords, CurrentWeather } from '../types/weather';

const CACHE_TTL = 10 * 60 * 1000; // 10 minutos

const cacheKey = ({ lat, lon }: Coords) => `weather:${lat.toFixed(2)},${lon.toFixed(2)}`;

export function readCachedWeather(coords: Coords): CurrentWeather | null {
  try {
    const raw = sessionStorage.getItem(cacheKey(coords));
    if (!raw) return null;
    const { at, data } = JSON.parse(raw) as { at: number; data: CurrentWeather };
    return Date.now() - at < CACHE_TTL ? data : null;
  } catch {
    return null;
  }
}

export async function getCurrentWeather(
  coords: Coords,
  signal?: AbortSignal
): Promise<CurrentWeather> {
  const cached = readCachedWeather(coords);
  if (cached) return cached;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat.toFixed(2)}&longitude=${coords.lon.toFixed(2)}&current_weather=true&timezone=auto`;

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Error al obtener clima actual: ${res.status}`);
  const data = await res.json();

  if (!data.current_weather) throw new Error('Respuesta sin clima actual');

  try {
    sessionStorage.setItem(
      cacheKey(coords),
      JSON.stringify({ at: Date.now(), data: data.current_weather })
    );
  } catch {
    // almacenamiento no disponible
  }

  return data.current_weather;
}
