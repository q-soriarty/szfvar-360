# Tech Stack — végleges döntés

## Stack

| Réteg | Technológia | Verzió |
|---|---|---|
| **Frontend** | React + TypeScript + Vite + Tailwind CSS | React 19, Vite 6, TS 5, Tailwind 4 |
| **Panoráma** | Photo Sphere Viewer v5 | @photo-sphere-viewer/* 5.x |
| **Térkép** | React Leaflet + OpenStreetMap | react-leaflet 5.x |
| **Admin felület** | React Admin | react-admin 5.x |
| **Backend** | Laravel | 11.x (PHP 8.2+) |
| **Adatbázis** | MySQL | 8.x |
| **Hosting** | cPanel shared hosting | — |

## Architektúra

```
Fejlesztő gép (Docker)              cPanel shared hosting
┌─────────────────────┐             ┌──────────────────────────────┐
│ React dev server    │  build+FTP  │ public_html/                  │
│ Laravel dev server  │ ──────────► │   index.html + assets/        │ React build
│ MySQL               │             │   admin/                      │ React Admin build
│ phpMyAdmin          │             │   api/                        │ Laravel
└─────────────────────┘             │     .htaccess (URL rewrite)  │
                                    │     public/ (Laravel entry)   │
                                    │   panoramas/                  │ 360° képek
                                    │   .htaccess (SPA routing)    │
                                    │                               │
                                    │ MySQL adatbázis               │
                                    └──────────────────────────────┘
```

## Miért ez a stack

### React + TypeScript frontend
- Photo Sphere Viewer v5 TypeScript-first — típusbiztos integráció
- AI coding ágensek a legjobban React + TS kódot generálnak
- Komponens architektúra természetesen illeszkedik a projekt struktúrájához
- Build output: statikus fájlok → cPanel-en változtatás nélkül fut

### Laravel backend
- cPanel-en natívan fut PHP — nincs szükség Docker-re, Node.js-re produkciónban
- Laravel a legjobban dokumentált PHP framework, AI ágensek kiválóan ismerik
- Eloquent ORM, beépített auth, file upload, migrációk, validation — mind megvan
- Az önkormányzat IT csapata számára a PHP ismertebb és karbantarthatóbb

### MySQL adatbázis
- cPanel-ből egy kattintással létrehozható
- phpMyAdmin-ból kezelhető grafikus felületen
- Az üzemeltetési csapat számára nem igényel új kompetenciát
- A projekt adatmodellje (checkpoints, nodes, links) nem igényel PostgreSQL-specifikus feature-öket

### cPanel hosting
- Az önkormányzatnál bevett gyakorlat
- Managed szolgáltatás: backup, SSL, OS frissítés a provider felelőssége
- Alacsony karbantartási nyomás az üzemeltetési csapaton
- Ha az IT-s kolléga elmegy, bárki más is átveheti

## Ami szándékosan ki lett zárva

| Technológia | Miért nem |
|---|---|
| **Supabase (cloud vagy self-hosted)** | Semmilyen cloud/külső szolgáltatás nem megengedett. Self-hosted Supabase túl komplex üzemeltetés (7-8 Docker konténer). |
| **Node.js backend** | cPanel-en nem fut megbízhatóan. VPS kellene hozzá, ami növeli az üzemeltetési terhet. |
| **PostgreSQL** | cPanel nem támogatja natívan. MySQL bőven elegendő ehhez a projekthez. |
| **Next.js** | SSR szükségtelen, cPanel-en nem futtatható, extra komplexitás. |
| **Vanilla JS** | A PSV v5 TypeScript integrációja és az AI agent hatékonyság miatt React + TS jobb választás. |
| **Bármilyen cloud szolgáltatás** | Cloudflare, Vercel, Supabase Cloud, AWS — mind kizárva. Standalone megoldás kell. |

## Fejlesztési környezet

Lokálisan Docker-ben fejlesztünk, a prod cPanel-en fut. A kód azonos, csak a config különbözik.

```yaml
# docker-compose.dev.yml
services:
  web:
    image: php:8.2-apache
    ports: ["8080:80"]
    volumes:
      - ./public_html:/var/www/html

  mysql:
    image: mysql:8.0
    ports: ["3306:3306"]
    environment:
      MYSQL_DATABASE: virtual_tour
      MYSQL_USER: tour_user
      MYSQL_PASSWORD: dev_password
      MYSQL_ROOT_PASSWORD: root

  phpmyadmin:
    image: phpmyadmin:latest
    ports: ["8081:80"]
    environment:
      PMA_HOST: mysql
```

## Deploy folyamat

```
1. Frontend build:     npm run build → dist/
2. Admin build:        npm run build:admin → admin/
3. FTP upload:         dist/ → public_html/
                       admin/ → public_html/admin/
                       api/ → public_html/api/
4. Egyszer (setup):    cPanel Terminal → cd api && composer install
5. DB setup:           phpMyAdmin → import install.sql
```
