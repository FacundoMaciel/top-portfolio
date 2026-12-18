import { useCallback, useEffect, useState } from 'react';
import { profile } from '../data/profile';
import type { Coords } from '../types/weather';

// Ubicación por defecto: la ciudad base del perfil
const DEFAULT_LOCATION: Coords = { lat: profile.base.lat, lon: profile.base.lon };

const GEO_OPTIONS: PositionOptions = {
  enableHighAccuracy: false,
  timeout: 8000,
  maximumAge: 30 * 60 * 1000,
};

const canGeolocate = typeof navigator !== 'undefined' && 'geolocation' in navigator;

/**
 * Nunca muestra el aviso de permisos al cargar la página:
 * - si el usuario ya dio permiso antes, usa su ubicación;
 * - si no, usa la ubicación por defecto y expone `requestLocation` para pedirla a demanda.
 * `location` es null solo mientras se resuelve (milisegundos), así el clima se pide una vez.
 */
export function useUserLocation() {
  const [location, setLocation] = useState<Coords | null>(null);
  const [isDefault, setIsDefault] = useState(false);
  const [locating, setLocating] = useState(false);

  const locate = useCallback(() => {
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setIsDefault(false);
        setLocating(false);
      },
      () => {
        setLocation((prev) => prev ?? DEFAULT_LOCATION);
        setIsDefault(true);
        setLocating(false);
      },
      GEO_OPTIONS
    );
  }, []);

  useEffect(() => {
    let cancelled = false;
    const applyDefault = () => {
      if (cancelled) return;
      setIsDefault(true);
      setLocation(DEFAULT_LOCATION);
    };

    if (!canGeolocate || !navigator.permissions) {
      applyDefault();
      return;
    }

    navigator.permissions
      .query({ name: 'geolocation' })
      .then((status) => {
        if (cancelled) return;
        if (status.state === 'granted') locate();
        else applyDefault();
      })
      .catch(applyDefault);

    return () => {
      cancelled = true;
    };
  }, [locate]);

  return {
    location,
    isDefault,
    locating,
    canRequest: canGeolocate && isDefault,
    requestLocation: locate,
  };
}
