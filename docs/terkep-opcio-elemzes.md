# Térkép megvalósítás — opció elemzés

A specifikáció 3 opciót vázol a főoldali térkép megvalósítására. Ez a dokumentum őszintén elemzi mindhármat, majd egy 4. hibrid opciót is felvet.

---

## A) Kézzel rajzolt háttérkép + HTML/CSS overlay

Egy illusztrátor (Tomi) rajzol egy egyedi térképet Székesfehérvárról. Ez egy nagy kép (`map-background.jpg`), felette a checkpointok abszolút pozícionált HTML elemek (százalékos `map_x`, `map_y` koordinátákkal).

### Pro

- **Egyedi vizuális identitás** — semmilyen más város oldala nem néz ki így
- **Technikailag egyszerű** — egy `<img>` + rárakott `<div>`-ek, CSS animáció
- **Nincs külső függőség** — sem tile provider, sem API, sem internet kell hozzá
- **Illeszkedik a design koncepcióhoz** — sötét navy + arany checkpointok egy művészi térképen

### Contra

- **Külső függőség az illusztrátortól** — amíg Tomi nem rajzol, nincs térkép. Ha változás kell (új utca, új terület), újra kell rajzolni.
- **Nem geográfiailag pontos** — a checkpoint pozíciók (map_x, map_y %) az adott képhez kötöttek, nem valós koordináták
- **Reszponzív kezelés problémás** — különböző képarányokon (mobil vs. desktop vs. tablet) a százalékos pozícionálás eltolódhat. Az illusztráció szélei levágódnak vagy üres sáv marad.
- **Zoom/pan nincs** — egy statikus kép nem zoomolható értelmes módon. Ha sok checkpoint lesz (9+ a spec szerint), zsúfolttá válik.
- **Nem újrahasználható** — más városra teljesen új illusztráció kell

### Megvalósítási idő

- Kód: **0.5 nap** (kép + pozícionált elemek + hover + animáció)
- Illusztráció: **?** (rajtunk kívül áll, napok-hetek)

### Komplexitás: alacsony

Technikailag a legegyszerűbb, de a reszponzív viselkedés finomhangolása időt vesz el.

---

## B) Kódból generált SVG térkép

SVG elemekből (`<path>`, `<circle>`, `<text>`) felépített sematikus térkép. Az utcák, parkok, épületek kézzel rajzolt SVG path-ok.

### Pro

- **Teljesen kódban él** — verziókezelhető, módosítható fejlesztő által
- **Natívan reszponzív** — SVG `viewBox` automatikusan skálázódik
- **Animálható** — SVG elemek CSS-sel és JS-sel animálhatók (útvonalak rajzolása, highlight)
- **Nincs külső függőség** — sem kép, sem tile provider
- **Könnyű placeholder** — a fejlesztés indulhat egy egyszerű SVG-vel

### Contra

- **Nagyon időigényes jól csinálni** — egy városról szép SVG térképet rajzolni kézzel (akár Figma/Illustrator-ból exportálva) napokig tart
- **Sematikus, nem látványos** — nehéz elérni az A) opció vizuális szintjét
- **SVG path-ok karbantartása nehéz** — egy komplex SVG térkép `d` attribútumai olvashatatlanok, módosításuk speciális eszközt igényel
- **AI ágensek nem tudnak szép SVG térképet generálni** — ez kézi munka
- **Nem geográfiailag pontos** — mint az A), a pozíciók az SVG viewBox-hoz kötöttek

### Megvalósítási idő

- Placeholder (egyszerű sematikus): **0.5 nap**
- Részletes szép térkép: **3-5 nap** (SVG rajzolás + finomhangolás)

### Komplexitás: közepes

A placeholder egyszerű, de a végleges verzió magas kézi munkát igényel.

---

## C) Leaflet.js + stilizált OpenStreetMap

React Leaflet (`react-leaflet`) interaktív térkép egyedi sötét stílusú tile-okkal. A checkpointok Leaflet markerek valós GPS koordinátákon.

### Pro

- **Geográfiailag pontos** — valós GPS koordináták, valós utcák, valós pozíciók
- **Zoom/pan beépítve** — pinch zoom, scroll zoom, drag, mobilon natív gesztusok
- **Checkpoint hozzáadás triviális** — admin felületen: kattints a térképre → lat/lng mentve. Nincs map_x/map_y kalibrálás.
- **React Leaflet jól karbantartott** — TypeScript típusok, React 19 kompatibilis, nagy közösség
- **AI ágensek kiválóan ismerik** — Leaflet a legjobban dokumentált nyílt térképes library
- **Újrahasználható** — más városra: center koordináta + checkpointok csere, kész. A spec "Több város támogatás" jövőbeli feature-je triviálisan megoldható.
- **Egyedi stílusok elérhetők** — Stadia Maps, Carto, Mapbox mind kínálnak sötét tile stílusokat, amelyek illeszkedhetnek a navy + arany design-hoz
- **Waze/Google Maps integráció természetes** — a checkpoint lat/lng közvetlenül használható útvonaltervezéshez
- **Offline tile-ok is lehetségesek** — self-hosted tile server-rel nincs külső függőség

### Contra

- **"Generikus" megjelenés** — bármilyen stílussal is, egy tile térkép "térkép alkalmazásnak" néz ki, nem egyedi művészi élménynek
- **Tile provider függőség** — szükség van egy tile szerverre (ingyenes opciók: OpenStreetMap, Stadia Maps free tier, Carto free tier). Ha a provider megszűnik, tile-t kell cserélni.
- **Internet szükséges a tile-ok betöltéséhez** — offline nem működik alapból (de cache-elhető)
- **A spec eredeti design víziójától eltér** — a mockup egy egyedi, művészi térképet mutat, nem egy Google Maps-szerű interfészt

### Megvalósítási idő

- Működő térkép checkpointokkal: **0.5 nap**
- Egyedi sötét stílus + custom markerek + hover tooltip: **1 nap**
- Admin drag-and-drop: **szinte ingyen** (Leaflet marker `draggable: true`)

### Komplexitás: alacsony

A react-leaflet könyvtár érett, jól dokumentált, a legtöbb funkció beépített.

---

## D) Hibrid: Leaflet + egyedi háttérkép overlay (nem a spec-ben, de érdemes megfontolni)

Leaflet támogatja az `ImageOverlay` funkciót: egy egyedi kép (Tomi illusztrációja) használható tile-ok helyett háttérként, miközben megtartjuk a Leaflet interaktivitását.

```tsx
import { MapContainer, ImageOverlay, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Az illusztráció "bounds"-ja GPS koordinátákban
const mapBounds: L.LatLngBoundsExpression = [
  [47.170, 18.370],  // délnyugati sarok (Székesfehérvár)
  [47.210, 18.440],  // északkeleti sarok
];

<MapContainer
  center={[47.19, 18.41]}
  zoom={14}
  maxZoom={17}
  minZoom={13}
  maxBounds={mapBounds}
>
  <ImageOverlay
    url="/assets/map-background.jpg"
    bounds={mapBounds}
  />
  {checkpoints.map(cp => (
    <Marker
      key={cp.id}
      position={[cp.latitude, cp.longitude]}
      draggable={isAdmin}
    >
      <Popup>{cp.name}</Popup>
    </Marker>
  ))}
</MapContainer>
```

### Pro (mindkét világ előnyei)

- **Egyedi vizuális megjelenés** — Tomi illusztrációja a háttér
- **Geográfiailag pontos** — a markerek valós GPS koordinátákon vannak
- **Zoom/pan beépítve** — Leaflet kezeli
- **Admin drag-and-drop** — Leaflet `draggable` marker, lat/lng mentés
- **Fallback lehetőség** — amíg nincs illusztráció, sötét tile-ok. Amikor kész, image overlay csere.
- **Több város támogatás** — városonként más háttérkép + más bounds
- **A map_x/map_y vs lat/lng probléma megoldva** — csak lat/lng kell, a Leaflet mindent kezel

### Contra

- **Az illusztráció georeferálása szükséges** — az illusztrációt pontosan a valós GPS bounds-okra kell illeszteni. Ha a rajz nem pontos, a markerek "mellé" kerülnek.
- **Zoom szinteken az illusztráció pixelesedhet** — ha nagyon bezoomolnak, a raszteres kép minősége romlik. Megoldás: több felbontású kép vagy zoom korlátozás.
- **Továbbra is illusztrátor függőség** — de a fejlesztés nem blokkolódik (tile fallback)

### Megvalósítási idő

- Leaflet + tile háttér + checkpointok: **0.5 nap**
- ImageOverlay csere amikor kész az illusztráció: **1 óra**
- Admin drag-and-drop: **beépített**

### Komplexitás: alacsony-közepes

---

## Összehasonlító táblázat

| Szempont | A) Háttérkép | B) SVG | C) Leaflet | D) Hibrid |
|---|---|---|---|---|
| **Megvalósítási idő (kód)** | 0.5 nap | 0.5-5 nap | 0.5-1 nap | 0.5 nap |
| **Illusztrátor szükséges** | Igen (blokkoló) | Nem | Nem | Igen (nem blokkoló) |
| **Vizuális egyediség** | Magas | Közepes | Alacsony | Magas |
| **Geográfiai pontosság** | Nincs | Nincs | Teljes | Teljes |
| **Zoom/pan** | Nincs | Korlátozott | Beépített | Beépített |
| **Reszponzív** | Problémás | Jó (viewBox) | Beépített | Beépített |
| **Admin drag-and-drop** | Egyedi kód kell | Egyedi kód kell | Beépített | Beépített |
| **Több város támogatás** | Új kép + újrakalibrálás | Új SVG | Koordináta csere | Új kép + bounds |
| **AI agent ismertség** | Alacsony | Alacsony | Magas | Magas |
| **Külső függőség** | Nincs | Nincs | Tile provider | Tile provider (fallback) |
| **Offline működés** | Igen | Igen | Nem (alap) | Nem (alap) |
| **TypeScript támogatás** | N/A | N/A | Kiváló (react-leaflet) | Kiváló |
| **Waze/GMaps integráció** | Külön GPS kell | Külön GPS kell | Natív (lat/lng) | Natív (lat/lng) |

## Ajánlás

A **D) Hibrid** megoldás a legpragmatikusabb:

1. **Indulás Leaflet + sötét tile-okkal** — fejlesztés azonnal indulhat, nem blokkolja illusztrátor
2. **Amikor kész az illusztráció** → `ImageOverlay` csere, 1 óra munka
3. **Ha sosem készül el az illusztráció** → a sötét stílusú tile térkép önmagában is működik
4. **GPS koordináták mindenhol** → admin felület egyszerűbb, Waze/Google Maps integráció ingyen, több város támogatás triviális
5. **A DB sémából a `map_x`/`map_y` mezők elhagyhatók** → csak `latitude`/`longitude` kell

Ez az egyetlen opció ahol a fejlesztés nem függ külső személytől, de a végeredmény mégis lehet vizuálisan egyedi.
