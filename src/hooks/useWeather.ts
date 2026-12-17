import { useEffect, useState } from 'react';
import { getCurrentWeather } from '../services/openWeather';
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

    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    getCurrentWeather({ lat, lon }, controller.signal)
      .then((weather) => setState({ weather, loading: false, error: null }))
      .catch(() => {
        if (controller.signal.aborted) return;
        setState({ weather: null, loading: false, error: 'No se pudo cargar el clima' });
      });

    return () => controller.abort();
  }, [lat, lon]);

  return state;
}
