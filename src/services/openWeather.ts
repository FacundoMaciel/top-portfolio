// Servicio para obtener el clima actual desde Open-Meteo (sin API key)
import type { Coords, CurrentWeather } from '../types/weather';

export async function getCurrentWeather(
  { lat, lon }: Coords,
  signal?: AbortSignal
): Promise<CurrentWeather> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Error al obtener clima actual: ${res.status}`);
  const data = await res.json();

  if (!data.current_weather) throw new Error('Respuesta sin clima actual');

  return data.current_weather;
}
