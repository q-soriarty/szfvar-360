import { useState, useCallback, useEffect } from 'react';
import { Sun, Moon, Locate, Type } from 'lucide-react';
import { MapView } from '@/components/map/MapView';
import { PanoramaPopup } from '@/components/panorama/PanoramaPopup';
import { LanguagePopup } from '@/components/ui/LanguagePopup';
import { LOCATIONS, type LocationData } from '@/lib/locations';
import { PANORAMA_MAP } from '@/lib/panorama-map';
import { useI18n } from '@/lib/i18n-context';
import type { LocationCategory } from '@/types';

type Theme = 'dark' | 'light';

const CATEGORY_KEYS: { key: LocationCategory; tKey: 'cat_sacred' | 'cat_museum' | 'cat_square' | 'cat_historic' | 'cat_sport' }[] = [
  { key: 'sacred', tKey: 'cat_sacred' },
  { key: 'museum', tKey: 'cat_museum' },
  { key: 'square', tKey: 'cat_square' },
  { key: 'historic', tKey: 'cat_historic' },
  { key: 'sport', tKey: 'cat_sport' },
];

/** Fooldal — terkep nezet, atlatszo overlay fejleccel (mockup alapjan) */
export function MapPage() {
  const { t } = useI18n();
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('szfvar-theme') as Theme) || 'dark';
  });
  const [activeCategories, setActiveCategories] = useState<Set<LocationCategory>>(() => new Set());
  const [themeFading, setThemeFading] = useState(false);
  const [fadeColor, setFadeColor] = useState('');
  const [showLabels, setShowLabels] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);

  // Téma alkalmazása a documentElement-re
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('szfvar-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    // Rögzítjük a JELENLEGI téma köztes színét az overlay-hez
    setFadeColor(theme === 'dark' ? '#0b0e15' : '#ddd8ca');
    setThemeFading(true);
    // 40%-nál (280ms) az overlay teljesen átlátszatlan → itt váltunk
    setTimeout(() => {
      setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    }, 280);
    // Animáció vége (700ms) → overlay eltávolítása
    setTimeout(() => {
      setThemeFading(false);
    }, 720);
  }, [theme]);

  const toggleCategory = useCallback((cat: LocationCategory) => {
    setActiveCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) {
        next.delete(cat);
      } else {
        next.add(cat);
      }
      return next;
    });
  }, []);

  const handleLocationClick = useCallback((loc: LocationData) => {
    setSelectedLocation(loc);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedLocation(null);
  }, []);

  // Statisztika
  const totalScenes = Object.values(PANORAMA_MAP).reduce((sum, scenes) => sum + scenes.length, 0);

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Terkep — z-0 hogy a popup (z-[2000]) felé kerülhessen */}
      <div className="absolute inset-0 z-0">
        <MapView
          onLocationClick={handleLocationClick}
          theme={theme}
          selectedLocationId={selectedLocation?.id ?? null}
          activeCategories={activeCategories}
          showLabels={showLabels}
          resetTrigger={resetTrigger}
        />
      </div>

      {/* Témaváltás fade overlay */}
      {themeFading && (
        <div
          className="absolute inset-0 z-[3000] theme-transition-overlay"
          style={{ backgroundColor: fadeColor }}
        />
      )}

      {/* Vignette overlay */}
      <div className="absolute inset-0 z-[500] map-vignette" />

      {/* Overlay fejlec — bal felso */}
      <div className="absolute top-3 left-3 md:top-6 md:left-6 z-[1000] pointer-events-none select-none">
        <h1 className="font-heading text-2xl md:text-4xl font-bold leading-tight heading-gradient">
          {t('site_title')}
        </h1>
        <p className="text-text-muted text-[10px] md:text-sm tracking-[0.25em] uppercase mt-0.5 md:mt-1">
          {t('site_subtitle')}
        </p>
        <p className="text-text-muted/60 text-[9px] md:text-[10px] tracking-wider mt-1">
          {t('site_stats', { locations: LOCATIONS.length, scenes: totalScenes })}
        </p>
      </div>

      {/* Kategória szűrő — mobilon alul (hint felett), desktopon fejléc alatt */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-6 md:bottom-auto md:top-[7.5rem] z-[1000] flex gap-1 md:gap-1.5 md:flex-wrap">
        {CATEGORY_KEYS.map((cat) => {
          const isActive = activeCategories.has(cat.key);
          return (
            <button
              key={cat.key}
              onClick={() => toggleCategory(cat.key)}
              className={`category-chip text-[10px] md:text-[11px] px-2.5 md:px-3 py-0.5 md:py-1 rounded-full border backdrop-blur-sm font-body whitespace-nowrap ${
                isActive
                  ? 'bg-accent/20 border-accent/60 text-accent'
                  : 'bg-card/60 border-accent/15 text-text-muted hover:text-text'
              }`}
            >
              {t(cat.tKey)}
            </button>
          );
        })}
      </div>

      {/* Jobb oldali gombok — egy oszlopban, page szinten (vignette felett) */}
      <div className="absolute top-3 md:top-6 right-3 md:right-6 z-[1000] flex flex-col gap-1.5 md:gap-2">
        <button
          onClick={() => setResetTrigger((n) => n + 1)}
          className="flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-xl backdrop-blur-sm border bg-card/85 border-accent/20 text-accent hover:bg-accent/15 hover:border-accent/40 transition-all duration-200 cursor-pointer"
          title={t('btn_all_locations')}
          aria-label={t('btn_all_locations')}
        >
          <Locate size={20} />
        </button>
        <button
          onClick={() => setShowLabels((v) => !v)}
          className={`flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-xl backdrop-blur-sm border transition-all duration-200 cursor-pointer ${
            showLabels
              ? 'bg-accent/20 border-accent/50 text-accent'
              : 'bg-card/85 border-accent/20 text-accent hover:bg-accent/15 hover:border-accent/40'
          }`}
          title={showLabels ? t('btn_hide_labels') : t('btn_show_labels')}
          aria-label={showLabels ? t('btn_hide_labels') : t('btn_show_labels')}
        >
          <Type size={20} />
        </button>
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-xl backdrop-blur-sm border bg-card/85 border-accent/20 text-accent hover:bg-accent/15 hover:border-accent/40 transition-all duration-200 cursor-pointer"
          title={theme === 'dark' ? t('btn_light_mode') : t('btn_dark_mode')}
          aria-label={theme === 'dark' ? t('btn_light_mode') : t('btn_dark_mode')}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <LanguagePopup />
      </div>

      {/* Also utmutato hint — elrejtjuk ha popup nyitva */}
      {!selectedLocation && (
        <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none w-[calc(100%-1.5rem)] md:w-auto">
          <div className="bg-card/85 backdrop-blur-sm border border-accent/15 rounded-xl px-4 md:px-6 py-2.5 md:py-3 text-center">
            <p className="text-text-muted text-xs md:text-sm">
              {t('hint_click')}{' '}
              <span className="inline-block w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-accent align-middle" />{' '}
              <span className="text-text font-medium">{t('hint_marker')}</span>{' '}
              {t('hint_start_tour')}
            </p>
          </div>
        </div>
      )}

      {/* Branding — bal also, csak desktopra */}
      <div className="hidden md:block absolute bottom-6 left-6 z-[1000] pointer-events-none select-none">
        <p className="text-text-muted/50 text-[10px] tracking-[0.15em] uppercase leading-relaxed">
          {t('branding_line1')}<br />
          {t('branding_line2')}
        </p>
      </div>

      {/* Város címer — jobb alsó, csak desktop */}
      <div className="hidden md:block absolute bottom-6 right-6 z-[1000] pointer-events-none select-none">
        <img
          src="/assets/szfvar/szekesfehervar_logo@2x.png"
          alt={t('crest_alt')}
          className="w-14 h-auto opacity-70"
        />
      </div>

      {/* Panoráma popup */}
      {selectedLocation && (
        <PanoramaPopup
          key={selectedLocation.id}
          location={selectedLocation}
          onClose={handleClose}
        />
      )}
    </div>
  );
}
