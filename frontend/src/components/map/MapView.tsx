import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, GeoJSON, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import { latLngBounds, geoJSON as leafletGeoJSON, type PathOptions, type CircleMarker as LCircleMarker } from 'leaflet';
import type { GeoJsonObject } from 'geojson';
import { LOCATIONS, type LocationData } from '@/lib/locations';
import type { LocationCategory } from '@/types';
import 'leaflet/dist/leaflet.css';

const STYLES = {
  dark: {
    boundary: {
      color: '#d4a853',
      weight: 1.5,
      opacity: 0.4,
      fillColor: '#d4a853',
      fillOpacity: 0.03,
      dashArray: '6 4',
    } as PathOptions,
    marker: {
      fillColor: '#d4a853',
      fillOpacity: 1,
      color: '#9a7a28',
      weight: 1.5,
    } as PathOptions,
    markerHover: {
      fillColor: '#f0d48a',
      fillOpacity: 1,
      color: '#b8923a',
      weight: 2,
    } as PathOptions,
    markerSelected: {
      fillColor: '#f0d48a',
      fillOpacity: 1,
      color: '#b8923a',
      weight: 2.5,
    } as PathOptions,
    dot: {
      fillColor: '#9a7a28',
      fillOpacity: 1,
      color: '#9a7a28',
      weight: 0,
    } as PathOptions,
    dotHover: {
      fillColor: '#b8923a',
      fillOpacity: 1,
      color: '#b8923a',
      weight: 0,
    } as PathOptions,
  },
  light: {
    boundary: {
      color: '#8b6914',
      weight: 2,
      opacity: 0.6,
      fillColor: '#8b6914',
      fillOpacity: 0.04,
      dashArray: '6 4',
    } as PathOptions,
    marker: {
      fillColor: '#9a7418',
      fillOpacity: 1,
      color: '#c4a850',
      weight: 1.5,
    } as PathOptions,
    markerHover: {
      fillColor: '#b8923a',
      fillOpacity: 1,
      color: '#d4b860',
      weight: 2,
    } as PathOptions,
    markerSelected: {
      fillColor: '#b8923a',
      fillOpacity: 1,
      color: '#d4b860',
      weight: 2.5,
    } as PathOptions,
    dot: {
      fillColor: '#c4a850',
      fillOpacity: 1,
      color: '#c4a850',
      weight: 0,
    } as PathOptions,
    dotHover: {
      fillColor: '#d4b860',
      fillOpacity: 1,
      color: '#d4b860',
      weight: 0,
    } as PathOptions,
  },
};

const TILE_URLS = {
  dark: 'https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png',
  light: 'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png',
};

const LABEL_URLS = {
  dark: 'https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png',
  light: 'https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png',
};

/** Utcanév réteg — saját pane-ben, a tile filter nem érinti */
function LabelsLayer({ show, theme }: { show: boolean; theme: 'dark' | 'light' }) {
  const map = useMap();

  useEffect(() => {
    if (!map.getPane('labels')) {
      const pane = map.createPane('labels');
      pane.style.zIndex = '350';
    }
  }, [map]);

  if (!show) return null;

  return (
    <TileLayer
      key={`labels-${theme}`}
      url={LABEL_URLS[theme]}
      pane="labels"
    />
  );
}

const isMobile = () => window.innerWidth < 768;

/** Vektor kör marker — külső kör + belső pötty */
function LocationMarker({
  loc,
  isSelected,
  onClick,
  theme,
}: {
  loc: LocationData;
  isSelected: boolean;
  onClick: () => void;
  theme: 'dark' | 'light';
}) {
  const outerRef = useRef<LCircleMarker>(null);
  const dotRef = useRef<LCircleMarker>(null);
  const s = STYLES[theme];
  const mobile = isMobile();

  const outerStyle = isSelected ? s.markerSelected : s.marker;
  const dotStyle = isSelected ? s.dotHover : s.dot;
  const outerRadius = isSelected ? (mobile ? 10 : 10) : (mobile ? 8 : 8);
  const dotRadius = isSelected ? (mobile ? 3.5 : 3.5) : (mobile ? 3 : 3);

  const handleMouseOver = useCallback(() => {
    if (!isSelected) {
      outerRef.current?.setStyle(s.markerHover);
      outerRef.current?.setRadius(9);
      dotRef.current?.setStyle(s.dotHover);
      dotRef.current?.setRadius(3);
    }
  }, [isSelected, s]);

  const handleMouseOut = useCallback(() => {
    if (!isSelected) {
      outerRef.current?.setStyle(s.marker);
      outerRef.current?.setRadius(8);
      dotRef.current?.setStyle(s.dot);
      dotRef.current?.setRadius(3);
    }
  }, [isSelected, s, mobile]);

  return (
    <>
      <CircleMarker
        ref={outerRef}
        center={[loc.lat, loc.lng]}
        radius={outerRadius}
        pathOptions={outerStyle}
        eventHandlers={{
          click: onClick,
          mouseover: handleMouseOver,
          mouseout: handleMouseOut,
        }}
      >
        <Tooltip
          direction="top"
          offset={[0, -8]}
          className="checkpoint-tooltip"
        >
          <span style={{ color: 'var(--color-accent)', fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: '15px', lineHeight: '1.3' }}>
            {loc.name}
          </span>
          <br />
          <span style={{ color: 'var(--color-text-muted)', fontFamily: "'DM Sans', sans-serif", fontSize: '12px', lineHeight: '1.4' }}>
            {loc.description}
          </span>
        </Tooltip>
      </CircleMarker>
      <CircleMarker
        ref={dotRef}
        center={[loc.lat, loc.lng]}
        radius={dotRadius}
        pathOptions={dotStyle}
        interactive={false}
      />
    </>
  );
}

/** Betöltéskor fitBounds + zoom/pan limitek (gombokat nem renderel) */
function MapBoundsController({
  boundary,
  resetTrigger,
}: {
  boundary: GeoJsonObject | null;
  resetTrigger: number;
}) {
  const map = useMap();

  const bounds = useMemo(() => {
    const b = latLngBounds(
      LOCATIONS.map((loc) => [loc.lat, loc.lng] as [number, number])
    );
    if (boundary) {
      b.extend(leafletGeoJSON(boundary).getBounds());
    }
    return b;
  }, [boundary]);

  // Limit-ek (újra)számolása az aktuális ablakmérethez
  const applyLimits = useCallback(() => {
    map.setMinZoom(0);
    map.setMaxBounds([[-90, -180], [90, 180]]);
    map.fitBounds(bounds, { paddingTopLeft: [50, 80], paddingBottomRight: [50, 120] });

    map.once('moveend', () => {
      if (boundary) {
        map.setMaxBounds(bounds.pad(0.3));
      }
      map.setMinZoom(map.getZoom());
    });
  }, [map, bounds, boundary]);

  // Első betöltés
  useEffect(() => {
    applyLimits();
  }, [applyLimits]);

  // Ablakméret változásra újraszámol (debounce — csak a resize végén)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(applyLimits, 300);
    };
    map.on('resize', onResize);
    return () => {
      clearTimeout(timer);
      map.off('resize', onResize);
    };
  }, [map, applyLimits]);

  // Reset trigger — MapPage-ből vezérelve
  useEffect(() => {
    if (resetTrigger > 0) {
      map.flyToBounds(bounds, { paddingTopLeft: [50, 80], paddingBottomRight: [50, 120], duration: 0.8 });
    }
  }, [map, bounds, resetTrigger]);

  return null;
}

interface MapViewProps {
  onLocationClick?: (loc: LocationData) => void;
  theme?: 'dark' | 'light';
  selectedLocationId?: number | null;
  activeCategories?: Set<LocationCategory>;
  showLabels?: boolean;
  resetTrigger?: number;
}

export function MapView({
  onLocationClick,
  theme = 'dark',
  selectedLocationId = null,
  activeCategories,
  showLabels = false,
  resetTrigger = 0,
}: MapViewProps) {
  const [boundary, setBoundary] = useState<GeoJsonObject | null>(null);

  useEffect(() => {
    fetch('/assets/szfvar-boundary.geojson')
      .then((r) => r.json())
      .then(setBoundary)
      .catch(() => {});
  }, []);

  // Szűrt lokációk kategória alapján
  const filteredLocations = useMemo(() => {
    if (!activeCategories || activeCategories.size === 0) return LOCATIONS;
    return LOCATIONS.filter((loc) => activeCategories.has(loc.category));
  }, [activeCategories]);

  return (
    <MapContainer
      center={[47.191, 18.410]}
      zoom={13}
      className="map-container h-screen w-full"
      zoomControl={false}
      attributionControl={false}
      zoomSnap={0.25}
      zoomDelta={0.5}
      wheelPxPerZoomLevel={120}
    >
      <TileLayer
        key={`base-${theme}`}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
        url={TILE_URLS[theme]}
      />
      {boundary && <GeoJSON key={`boundary-${theme}`} data={boundary} style={STYLES[theme].boundary} interactive={false} />}
      <LabelsLayer show={showLabels} theme={theme} />
      {filteredLocations.map((loc) => (
        <LocationMarker
          key={`${loc.id}-${theme}`}
          loc={loc}
          isSelected={loc.id === selectedLocationId}
          onClick={() => onLocationClick?.(loc)}
          theme={theme}
        />
      ))}
      <MapBoundsController boundary={boundary} resetTrigger={resetTrigger} />
    </MapContainer>
  );
}
