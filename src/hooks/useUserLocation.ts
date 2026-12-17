import { useEffect, useState } from 'react';
import type { Coords } from '../types/weather';

// Corrientes, AR: se usa si el usuario no comparte su ubicación
export const DEFAULT_LOCATION: Coords = { lat: -27.48, lon: -58.83 };

/**
 * Devuelve la ubicación del usuario. Hasta resolver la geolocalización
 * `location` es null, así el clima se pide una sola vez con la ubicación final.
 */
export function useUserLocation() {
  const [location, setLocation] = useState<Coords | null>(null);
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    const applyFallback = () => {
      setIsFallback(true);
      setLocation(DEFAULT_LOCATION);
    };

    if (!navigator.geolocation) {
      applyFallback();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      applyFallback,
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 10 * 60 * 1000 }
    );
  }, []);

  return { location, isFallback };
}
