# Közreműködés

Köszönjük az érdeklődést! Az alábbi irányelvek segítenek a közreműködésben.

## Fejlesztési környezet

1. Fork-old a repót
2. Klónozd: `git clone https://github.com/<te-neved>/szfvar-360.git`
3. Indítsd el Docker-rel: `docker compose -f docker-compose.dev.yml up`
4. Hozz létre egy feature branch-et: `git checkout -b feature/uj-funkcio`

## Kód stílus

- **Frontend:** TypeScript strict mode, Tailwind CSS utility-first
- **Backend:** Laravel konvenciók, PSR-12
- Commit üzenetek angolul, röviden, imperatív formában

## Pull request

1. Egy PR = egy feature vagy bugfix
2. Győződj meg róla, hogy `npm run build` hiba nélkül lefut
3. Írd le mit csinál a PR és miért

## Hibák jelentése

Nyiss egy [issue](https://github.com/q-soriarty/szfvar-360/issues)-t a következő információkkal:

- Mi történt vs. mi volt az elvárt viselkedés
- Böngésző + verzió
- Képernyőkép (ha releváns)
