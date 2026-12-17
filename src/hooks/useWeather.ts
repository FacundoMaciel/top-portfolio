import { useEffect, useState } from 'react';
import { getCurrentWeather, readCachedWeather } from '../services/openWeather';
import type { Coords, CurrentWeather } from '../types/weather';

interface WeatherState {
  weather: CurrentWeather | null;
  loading: boolean;
  error: string | null;
}

/** Pide el clima actual cuando hay coordenadas; con `null` espera. */
export function useCurrentWeather(coords: Coords | null) {
  const [state, setState] = useState<WeatherState>({
    weather: null,
    loading: true,
    error: null,
  });

  const lat = coords?.lat;
  const lon = coords?.lon;

  useEffect(() => {
    if (lat === undefined || lon === undefined) return;

    // Si está en caché se muestra al instante, sin estado de carga
    const cached = readCachedWeather({ lat, lon });
    if (cached) {
      setState({ weather: cached, loading: false, error: null });
      return;
    }

    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    getCurrentWeather({ lat, lon }, controller.signal)
      .then((weather) => setState({ weather, loading: false, error: null }))
      .catch(() => {
        if (controller.signal.aborted) return;
        setState({ weather: null, loading: false, error: 'error' });
      });

    return () => controller.abort();
  }, [lat, lon]);

  return state;
}
