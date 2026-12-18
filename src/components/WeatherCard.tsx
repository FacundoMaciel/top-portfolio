import { profile } from '../data/profile';
import { useUserLocation } from '../hooks/useUserLocation';
import { useCurrentWeather } from '../hooks/useWeather';
import { usePreferences } from '../i18n/preferences';

// Widget de clima con estilo HUD
export function WeatherCard() {
  const { t } = usePreferences();
  const { location, isDefault, locating, canRequest, requestLocation } = useUserLocation();
  const { weather, loading, error } = useCurrentWeather(location);

  return (
    <div className="border border-line bg-bg/40 p-4">
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-widest text-dim">
        <span>{t.weather.title}</span>
        {location && (
          <span className="truncate">
            {isDefault
              ? profile.base.label
              : `${location.lat.toFixed(2)}, ${location.lon.toFixed(2)}`}
          </span>
        )}
      </div>

      <div className="mt-3 min-h-14" aria-live="polite">
        {loading ? (
          <p className="animate-pulse font-mono text-xs text-muted">
            {location ? t.weather.loading : t.weather.locating}
          </p>
        ) : error || !weather ? (
          <p className="font-mono text-xs text-red-500">
            {error ? t.weather.error : t.weather.noData}
          </p>
        ) : (
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-3xl font-semibold tabular-nums">
                {Math.round(weather.temperature)}
                <span className="text-accent">°C</span>
              </p>
              <p className="mt-1 text-sm text-muted">
                {t.weather.conditions[weather.weathercode] ?? t.weather.unknown}
              </p>
            </div>
            <div className="text-right font-mono text-xs text-muted">
              <p>{t.weather.wind}</p>
              <p className="text-fg tabular-nums">{Math.round(weather.windspeed)} km/h</p>
            </div>
          </div>
        )}
      </div>

      {canRequest && (
        <button
          type="button"
          onClick={requestLocation}
          disabled={locating}
          className="mt-3 font-mono text-[11px] text-dim underline-offset-4 transition-colors hover:text-accent hover:underline disabled:opacity-60"
        >
          ⌖ {locating ? t.weather.locatingMe : t.weather.useMyLocation}
        </button>
      )}
    </div>
  );
}
