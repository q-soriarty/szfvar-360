import { useEffect, useRef, useCallback, useState } from 'react';
import { Viewer } from '@photo-sphere-viewer/core';
import { CubemapAdapter } from '@photo-sphere-viewer/cubemap-adapter';
import { X, ExternalLink, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { PANORAMA_MAP, getCubemapUrls, type PanoramaScene } from '@/lib/panorama-map';
import type { LocationData } from '@/lib/locations';
import { useI18n } from '@/lib/i18n-context';
import '@photo-sphere-viewer/core/index.css';

interface PanoramaPopupProps {
  location: LocationData;
  onClose: () => void;
}

export function PanoramaPopup({ location, onClose }: PanoramaPopupProps) {
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const scenes = PANORAMA_MAP[location.id] ?? [];
  const [sceneIndex, setSceneIndex] = useState(0);
  const [viewerReady, setViewerReady] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const pendingIndexRef = useRef<number | null>(null);
  const currentScene = scenes[sceneIndex] as PanoramaScene | undefined;

  // ESC billentyű bezárja
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // PSV viewer — requestAnimationFrame-mel várjuk meg hogy a DOM renderelődjön
  useEffect(() => {
    if (!containerRef.current || !currentScene) return;

    const el = containerRef.current;
    let viewer: Viewer | null = null;
    let cancelled = false;

    setViewerReady(false);

    // Várnunk kell egy frame-et, hogy a konténer megkapja a végleges méretét
    const raf = requestAnimationFrame(() => {
      if (cancelled || !el.offsetHeight) return;

      const cubemap = getCubemapUrls(currentScene.sceneId);

      viewer = new Viewer({
        container: el,
        adapter: CubemapAdapter,
        panorama: {
          type: 'separate' as const,
          paths: cubemap,
          flipTopBottom: true,
        },
        defaultYaw: 0,
        defaultPitch: 0,
        defaultZoomLvl: 10,
        navbar: ['zoom', 'fullscreen'],
        loadingTxt: '',
        rendererParameters: {
          antialias: true,
          alpha: true,
        },
        size: {
          width: '100%',
          height: '100%',
        },
      });

      viewer.addEventListener('ready', () => {
        if (!cancelled) {
          // Kényszerített újrarajzolás a cubemap varrat eltüntetéséhez
          viewer.needsUpdate();
          requestAnimationFrame(() => {
            viewer.needsUpdate();
            setViewerReady(true);
          });
        }
      }, { once: true });

      viewerRef.current = viewer;
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (viewer) {
        viewer.destroy();
        viewerRef.current = null;
      }
    };
  }, [currentScene]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  const changeScene = useCallback((idx: number) => {
    if (idx === sceneIndex || transitioning) return;
    pendingIndexRef.current = idx;
    setTransitioning(true);
    setViewerReady(false);
    // Fade-out kész → tényleges scene csere
    setTimeout(() => {
      setSceneIndex(pendingIndexRef.current!);
      pendingIndexRef.current = null;
      setTransitioning(false);
    }, 350);
  }, [sceneIndex, transitioning]);

  const prevScene = () => changeScene(Math.max(0, sceneIndex - 1));
  const nextScene = () => changeScene(Math.min(scenes.length - 1, sceneIndex + 1));

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`;
  const hasPanorama = scenes.length > 0;

  return (
    <div
      className="absolute inset-0 z-[2000] flex items-center justify-center p-0 md:p-4"
      onClick={handleBackdropClick}
    >
      {/* Háttér overlay */}
      <div className="absolute inset-0 bg-bg/60 backdrop-blur-sm backdrop-enter" />

      {/* Popup panel — animált belépés */}
      <div className="popup-enter relative w-full h-full md:w-[96%] md:h-[calc(100vh-2rem)] md:rounded-2xl overflow-hidden border-0 md:border border-accent/20 bg-card/95 backdrop-blur-md shadow-2xl flex flex-col">
        {/* Fejléc sáv — mobilon két sor, desktopon egy */}
        <div className="border-b border-accent/10 bg-card/80 shrink-0">
          {/* Felső sor: cím + bezárás */}
          <div className="relative flex items-center justify-between px-4 md:px-5 pt-3 pb-1 md:py-3">
            <div className="min-w-0 flex-1">
              <h2 className="font-heading text-base md:text-lg font-semibold text-accent">
                {location.name}
              </h2>
              <p className="text-text-muted text-xs truncate">
                {currentScene ? currentScene.title : location.description}
              </p>
            </div>

            {/* Desktop: gombok jobbra */}
            <div className="hidden md:flex items-center gap-2 ml-4 shrink-0">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg border border-accent/20 text-accent/70 hover:text-accent hover:border-accent/40 transition-colors duration-200"
                title={t('pano_open_gmaps')}
                aria-label={t('pano_open_gmaps')}
              >
                <ExternalLink size={16} />
              </a>
              <button
                onClick={onClose}
                className="flex items-center justify-center w-9 h-9 rounded-lg border border-accent/20 text-accent/70 hover:text-accent hover:bg-accent/10 hover:border-accent/40 transition-colors duration-200 cursor-pointer"
                title={t('pano_close')}
                aria-label={t('pano_close')}
              >
                <X size={18} />
              </button>
            </div>

            {/* Desktop: lapozó középen (abszolút pozíció) */}
            {scenes.length > 1 && (
              <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
                <button
                  onClick={prevScene}
                  disabled={sceneIndex === 0}
                  className="w-8 h-8 rounded-lg border border-accent/20 flex items-center justify-center text-accent disabled:opacity-30 hover:bg-accent/10 transition-colors cursor-pointer disabled:cursor-default"
                  aria-label={t('pano_prev')}
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-text-muted text-xs px-2 min-w-[3rem] text-center">
                  {sceneIndex + 1}/{scenes.length}
                </span>
                <button
                  onClick={nextScene}
                  disabled={sceneIndex === scenes.length - 1}
                  className="w-8 h-8 rounded-lg border border-accent/20 flex items-center justify-center text-accent disabled:opacity-30 hover:bg-accent/10 transition-colors cursor-pointer disabled:cursor-default"
                  aria-label={t('pano_next')}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}

            {/* Mobil: Google Maps + bezárás */}
            <div className="md:hidden flex items-center gap-2 ml-3 shrink-0">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg border border-accent/20 text-accent/70 hover:text-accent transition-colors"
                title={t('pano_open_gmaps')}
                aria-label={t('pano_open_gmaps')}
              >
                <ExternalLink size={16} />
              </a>
              <button
                onClick={onClose}
                className="flex items-center justify-center w-9 h-9 rounded-lg border border-accent/20 text-accent/70 hover:text-accent hover:bg-accent/10 transition-colors cursor-pointer"
                title={t('pano_close')}
                aria-label={t('pano_close')}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Mobil alsó sor: lapozó középen */}
          {scenes.length > 1 && (
            <div className="md:hidden flex items-center justify-center gap-1 px-4 pb-2.5">
              <button
                onClick={prevScene}
                disabled={sceneIndex === 0}
                className="w-8 h-8 rounded-lg border border-accent/20 flex items-center justify-center text-accent disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
                aria-label={t('pano_prev')}
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-text-muted text-xs px-2 min-w-[3rem] text-center">
                {sceneIndex + 1}/{scenes.length}
              </span>
              <button
                onClick={nextScene}
                disabled={sceneIndex === scenes.length - 1}
                className="w-8 h-8 rounded-lg border border-accent/20 flex items-center justify-center text-accent disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
                aria-label={t('pano_next')}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Panoráma terület — explicit mérettel, fade-in a betöltés után */}
        {hasPanorama ? (
          <div
            ref={containerRef}
            className="flex-1 w-full min-h-0 transition-opacity duration-350 ease-in-out"
            style={{ opacity: viewerReady ? 1 : 0 }}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
            <div className="w-20 h-20 rounded-full border-2 border-accent/30 flex items-center justify-center">
              <Maximize2 size={32} className="text-accent/50" />
            </div>
            <div>
              <p className="text-text font-heading text-xl font-semibold">
                {location.name}
              </p>
              <p className="text-text-muted text-sm mt-1">
                {t('pano_coming_soon')}
              </p>
            </div>
          </div>
        )}

        {/* Thumbnail csík — több scene esetén */}
        {scenes.length > 1 && (
          <div className="shrink-0 border-t border-accent/10 bg-card/80 px-3 py-2">
            <div className="thumb-strip flex gap-2 overflow-x-auto justify-center">
              {scenes.map((scene, idx) => (
                <button
                  key={scene.sceneId}
                  onClick={() => changeScene(idx)}
                  className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                    idx === sceneIndex
                      ? 'border-accent shadow-lg shadow-accent/20'
                      : 'border-transparent opacity-60 hover:opacity-100 hover:border-accent/30'
                  }`}
                  title={scene.title}
                  aria-label={scene.title}
                >
                  <img
                    src={`/assets/pano/${scene.sceneId}/mobile_f.jpg`}
                    alt={scene.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
