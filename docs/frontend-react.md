# Frontend: React + TypeScript + Vite

## Döntés

A frontend React + TypeScript + Vite stack-re épül. Ez végleges döntés, nem vita tárgya.

## Indoklás

### Photo Sphere Viewer v5 illeszkedés

A PSV v5 TypeScript-first library. A teljes API típusozott:
- Viewer config, plugin config — mind `interface`-ek
- Események típusozott payload-dal (`e.detail.position: { yaw: number; pitch: number }`)
- Plugin-ek generikusan lekérdezhetők: `viewer.getPlugin(VirtualTourPlugin)` → típushelyes return

React + TS környezetben ez azt jelenti, hogy:
- A `usePanoramaViewer` hook típusbiztosan kezeli a viewer lifecycle-t
- A Virtual Tour node-ok, linkek, markerek mind típusozott objektumok
- Az admin felületen a yaw/pitch/fov editor custom input-ként integrálható React formokba
- Fordítási időben kiderülnek a hibák, nem runtime-ban

Vanilla JS-ben mindez elveszne — nincs autocomplete, nincs típusellenőrzés, nincs refactor támogatás.

### AI coding agent hatékonyság

A React + TypeScript kombináció a legjobban dokumentált frontend stack:
- A legnagyobb training data mennyiség áll rendelkezésre (StackOverflow, GitHub, blog posts)
- AI ágensek (Claude, Copilot) a legmegbízhatóbb kódot generálják React + TS-hez
- A típusrendszer mint "contract" segíti az ágenseket a helyes kód generálásában
- Komponens-alapú architektúra: az ágensek izolált, tesztelhető egységeket kapnak

### Komponens architektúra a projekt struktúrájához

A projekt természetes módon bomlik React komponensekre:

```
<App>
  ├── <MapView>              — térkép + checkpointok (public főoldal)
  │   ├── <MapBackground>    — egyedi rajzolt háttérkép
  │   ├── <Checkpoint>       — pulzáló arany kör, emoji ikon
  │   └── <CheckpointTooltip> — hover panel: név, leírás, GPS linkek
  │
  ├── <PanoramaView>         — 360° nézet (PSV v5 wrapper)
  │   ├── <PanoramaViewer>   — PSV core + Virtual Tour + Markers
  │   ├── <PanoramaHUD>      — helyszín neve, gombok (Vissza, Megosztás, Útvonal)
  │   └── <PanoramaMinimap>  — PSV Map Plugin wrapper
  │
  └── <AdminPanel>           — React Admin (külön route)
      ├── <CheckpointList>
      ├── <CheckpointEdit>   — form + MapPositionInput (drag-and-drop)
      ├── <PanoramaEdit>     — form + YawPitchEditor (PSV beágyazás)
      └── <LinkEdit>         — from/to dropdown + vizuális yaw/pitch
```

Vanilla JS-ben ez a szétválasztás ad-hoc, nehezen karbantartható. React-ben ez természetes.

### State management

A nézetek közötti állapot (melyik checkpoint, melyik node, kamera pozíció) React state-ként kezelhető:

```typescript
// Egyszerű URL hash-alapú routing
// /#/map                     → MapView
// /#/checkpoint/5            → PanoramaView (checkpoint 5, entry node)
// /#/checkpoint/5/node/12    → PanoramaView (checkpoint 5, node 12)
// /#/admin                   → AdminPanel
```

React Router ezt natívan kezeli, fade átmenetekkel együtt.

### Build és deploy

```bash
npm run build    # → dist/ mappa (statikus HTML + JS + CSS)
```

A `dist/` mappa statikus fájlokat tartalmaz → FTP upload `public_html/`-ba a cPanel-en.
A cPanel-nek semmi köze a React-hez — csak kiszolgálja a fájlokat mint bármilyen webszerver.

Nincs szerver-oldali renderelés, nincs Node.js futtatókörnyezet szükséges produkciónban.

---

## Stack részletek

| Elem | Csomag | Verzió | Szerep |
|---|---|---|---|
| React | `react` | 19.x | UI framework |
| TypeScript | `typescript` | 5.x | Típusbiztonság |
| Vite | `vite` | 6.x | Build tool, dev server, HMR |
| React Router | `react-router-dom` | 7.x | SPA routing, hash mode |
| Tailwind CSS | `tailwindcss` | 4.x | Utility-first styling |
| TanStack Query | `@tanstack/react-query` | 5.x | Szerver state, cache, fetch |
| Photo Sphere Viewer | `@photo-sphere-viewer/*` | 5.x | 360° panoráma megjelenítés |
| React Admin | `react-admin` | 5.x | Admin CRUD felület |

### Ami szándékosan nincs benne

- **Next.js** — SSR/SSG nem szükséges, cPanel-en nem futtatható, extra komplexitás
- **Redux / Zustand** — TanStack Query + React context elegendő ehhez a projecthez
- **CSS-in-JS (styled-components, Emotion)** — Tailwind egyszerűbb, AI ágensek jobban ismerik
- **Storybook** — kis projekt, nem szükséges komponens katalógus
