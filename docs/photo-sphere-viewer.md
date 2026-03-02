# Photo Sphere Viewer v5 — Panoráma megjelenítő

## Miért ez?

| Szempont | PSV v5 | Pannellum | Marzipano | A-Frame |
|---|---|---|---|---|
| Aktívan karbantartott | Igen | Nem (2020~) | Nem (2019~) | Részben |
| TypeScript | Natív | Nincs | Nincs | Community |
| Plugin architektúra | 12+ plugin | Nincs | Nincs | ECS |
| Virtual Tour mód | Plugin | Beépített | Nincs | Nincs |
| Minimap | Plugin | Nincs | Nincs | Nincs |
| Gyroscope | Plugin | Részleges | Nincs | Igen |
| Bundle méret (core) | ~150KB | ~45KB | ~100KB | ~500KB+ |

A Pannellum 2020 óta nem karbantartott. A Photo Sphere Viewer v5 (mistic100/Damien Sorel) az egyetlen aktívan fejlesztett, TypeScript-first, plugin-alapú 360° megjelenítő.

- **Repository:** `github.com/mistic100/Photo-Sphere-Viewer`
- **npm:** `@photo-sphere-viewer/core` (v5.x)
- **Dokumentáció:** `photo-sphere-viewer.js.org`
- **Licensz:** MIT
- **Belső motor:** three.js (peer dependency, de nem kell közvetlenül használni)

---

## Telepítés

```bash
npm install @photo-sphere-viewer/core \
  @photo-sphere-viewer/markers-plugin \
  @photo-sphere-viewer/virtual-tour-plugin \
  @photo-sphere-viewer/map-plugin \
  @photo-sphere-viewer/gyroscope-plugin \
  @photo-sphere-viewer/gallery-plugin \
  @photo-sphere-viewer/autorotate-plugin \
  three
```

A `three` peer dependency — telepíteni kell, de közvetlenül nem használjuk.

---

## Plugin rendszer

A projekthez szükséges pluginek és szerepük:

| Plugin | npm csomag | Funkció |
|---|---|---|
| **Virtual Tour** | `@photo-sphere-viewer/virtual-tour-plugin` | Node-ok közötti nyilas navigáció (Google Street View-szerű) |
| **Markers** | `@photo-sphere-viewer/markers-plugin` | Egyedi hotspotok: szöveg, kép, link, videó, HTML |
| **Map** | `@photo-sphere-viewer/map-plugin` | Minimap overlay pozíció jelzővel |
| **Gyroscope** | `@photo-sphere-viewer/gyroscope-plugin` | Mobil eszköz orientáció / giroszkóp |
| **Gallery** | `@photo-sphere-viewer/gallery-plugin` | Thumbnail galéria scene választáshoz |
| **Autorotate** | `@photo-sphere-viewer/autorotate-plugin` | Automatikus forgás keypoint-okkal |

Egyéb elérhető pluginek (nem feltétlenül kell az 1. fázisban):

| Plugin | Funkció |
|---|---|
| `compass-plugin` | Iránytű overlay |
| `video-plugin` | 360°-os videó lejátszás |
| `stereo-plugin` | VR / sztereoszkópikus mód |
| `resolution-plugin` | Felbontás váltás (HD/SD) |
| `visible-range-plugin` | Pan/tilt korlátozás |
| `plan-plugin` | Alaprajz overlay |

---

## React integráció

PSV v5 nem ad hivatalos React komponenst, de a DOM ref-alapú integráció egyszerű és tiszta.

### Alap hook

```tsx
// hooks/usePanoramaViewer.ts
import { useEffect, useRef, useCallback } from 'react';
import { Viewer, type ViewerConfig } from '@photo-sphere-viewer/core';
import '@photo-sphere-viewer/core/index.css';

export function usePanoramaViewer(config: Omit<ViewerConfig, 'container'>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    viewerRef.current = new Viewer({
      ...config,
      container: containerRef.current,
    });

    return () => {
      viewerRef.current?.destroy();
      viewerRef.current = null;
    };
  }, []); // stabil mount — update-ekhez a viewer metódusait használjuk

  const getPlugin = useCallback(
    <T,>(PluginClass: new (...args: any[]) => T): T | undefined => {
      return viewerRef.current?.getPlugin(PluginClass as any) as T | undefined;
    },
    []
  );

  return { containerRef, viewerRef, getPlugin };
}
```

### React 18 StrictMode

StrictMode-ban a `useEffect` kétszer fut dev módban. A PSV `destroy()` tisztán kezeli ezt. Ha mégis villogás lenne:

```tsx
const initialized = useRef(false);

useEffect(() => {
  if (initialized.current) return;
  initialized.current = true;
  // viewer létrehozás...
}, []);
```

---

## Virtual Tour — node-ok közötti navigáció

Ez a projekt fő funkciója: checkpoint-on belüli panoráma nézőpontok közötti navigáció nyilakkal.

```tsx
import { Viewer } from '@photo-sphere-viewer/core';
import { VirtualTourPlugin } from '@photo-sphere-viewer/virtual-tour-plugin';
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin';
import { MapPlugin } from '@photo-sphere-viewer/map-plugin';

import '@photo-sphere-viewer/core/index.css';
import '@photo-sphere-viewer/virtual-tour-plugin/index.css';
import '@photo-sphere-viewer/markers-plugin/index.css';
import '@photo-sphere-viewer/map-plugin/index.css';

interface PanoNode {
  id: string;
  panorama: string;
  name: string;
  markers?: any[];
  links?: {
    nodeId: string;
    position: { yaw: number; pitch: number };
    label?: string;
  }[];
  gps?: [number, number];
}

// Viewer inicializálás Virtual Tour-ral
const viewer = new Viewer({
  container: containerRef.current,
  plugins: [
    [MarkersPlugin, {}],
    [VirtualTourPlugin, {
      nodes: nodes,
      startNodeId: startNodeId,
      renderMode: '3d',         // 3D pozícionált navigációs nyilak
      transitionOptions: {
        speed: '20rpm',
        fadeIn: true,
        rotation: true,
      },
    }],
    [MapPlugin, {
      imageUrl: '/assets/map-background.jpg',
      center: { x: 500, y: 500 },
      rotation: '135deg',
      defaultZoom: 40,
      hotspots: nodes
        .filter(n => n.gps)
        .map(n => ({
          id: n.id,
          yaw: n.gps![0],
          pitch: n.gps![1],
          tooltip: n.name,
        })),
    }],
  ],
});
```

### Node struktúra (adatbázisból jövő adat)

A Virtual Tour Plugin node-jai közvetlenül megfeleltethetők a `panorama_nodes` + `panorama_links` DB tábláknak:

```typescript
// DB-ből érkező adat átalakítása PSV node formátumra
function toPsvNodes(dbNodes: PanoramaNodeWithLinks[]): PanoNode[] {
  return dbNodes.map(node => ({
    id: String(node.id),
    panorama: node.image_path,  // equirectangular kép URL
    name: node.name,
    position: {
      yaw: degreesToRadians(node.default_yaw),
      pitch: degreesToRadians(node.default_pitch),
    },
    defaultZoomLvl: node.default_fov,
    links: node.panorama_links.map(link => ({
      nodeId: String(link.to_node_id),
      position: {
        yaw: degreesToRadians(link.yaw),
        pitch: degreesToRadians(link.pitch),
      },
      label: link.label,
    })),
  }));
}
```

---

## Programmatic API

### Kamera vezérlés

```tsx
// Pozícióra ugrás
viewer.rotate({ yaw: Math.PI / 2, pitch: 0 });

// Animált mozgás
viewer.animate({
  yaw: '90deg',
  pitch: '-10deg',
  zoom: 50,
  speed: '2rpm',
});

// Zoom / FOV
viewer.zoom(70); // 0-100 skála
```

### Események

```tsx
// Pozíció változás figyelése (admin editor-hoz hasznos)
viewer.addEventListener('position-updated', (e) => {
  const { yaw, pitch } = e.detail.position;
  // React state szinkronizálás
});

// Node váltás (Virtual Tour)
const vt = viewer.getPlugin(VirtualTourPlugin);
vt.addEventListener('node-changed', (e) => {
  const { node } = e.detail;
  // URL hash update, minimap szinkronizálás stb.
});
```

---

## Panoráma képek követelményei

| Tulajdonság | Követelmény |
|---|---|
| Formátum | JPEG (ajánlott) vagy PNG |
| Vetítés | **Equirectangular (2:1 arány kötelező)** |
| Felbontás (min) | 4096 x 2048 px |
| Felbontás (optimális) | 8192 x 4096 px |
| Fájlméret | 2-8 MB / kép |
| Elnevezés | `{helyszin}-{node}.jpg` pl. `stadion-fobejarat.jpg` |

---

## Admin felületen szükséges integráció

A yaw/pitch/fov vizuális szerkesztőhöz a PSV viewer beágyazható egy React Admin custom input-ba:

```tsx
// Koncepció — admin editor a default nézőpont beállításához
function YawPitchEditor({ value, onChange }: { value: { yaw: number; pitch: number; fov: number }; onChange: (v: any) => void }) {
  const { containerRef, viewerRef } = usePanoramaViewer({
    panorama: currentImageUrl,
    defaultYaw: value.yaw,
    defaultPitch: value.pitch,
    defaultZoomLvl: value.fov,
  });

  const handleSave = () => {
    if (!viewerRef.current) return;
    const pos = viewerRef.current.getPosition();
    const zoom = viewerRef.current.getZoomLevel();
    onChange({
      yaw: pos.yaw,
      pitch: pos.pitch,
      fov: zoom,
    });
  };

  return (
    <div>
      <div ref={containerRef} style={{ width: '100%', height: 400 }} />
      <button onClick={handleSave}>Aktuális nézet mentése</button>
    </div>
  );
}
```

---

## Fontos linkek

- Dokumentáció: https://photo-sphere-viewer.js.org/
- GitHub: https://github.com/mistic100/Photo-Sphere-Viewer
- Virtual Tour Plugin docs: https://photo-sphere-viewer.js.org/plugins/virtual-tour
- Markers Plugin docs: https://photo-sphere-viewer.js.org/plugins/markers
- Map Plugin docs: https://photo-sphere-viewer.js.org/plugins/map
