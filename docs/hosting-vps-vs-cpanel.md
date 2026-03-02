# Hosting — döntés

## Döntés: cPanel shared hosting

Az önkormányzatnál a cPanel bevett gyakorlat. A karbantartási nyomás minimalizálása az üzemeltetési csapaton fontosabb mint a technikai rugalmasság.

## Megkötések

- **Semmilyen cloud szolgáltatás nem használható** — sem Supabase, sem Cloudflare, sem Vercel, sem bármilyen külső BaaS/PaaS
- A teljes alkalmazás **standalone**, saját szerveren fut
- Egyetlen megengedett külső integráció: **OpenStreetMap tile-ok** a térkép megjelenítéshez
- Az adatbázis, backend, panoráma képek, auth — mind a cPanel-en

## Architektúra

```
cPanel shared hosting (havi ~5 000-8 000 Ft)
┌──────────────────────────────────┐
│ public_html/                      │
│   index.html + assets/           │  React build (statikus fájlok)
│   admin/                          │  React Admin build (statikus)
│   api/                            │  Laravel 11 (PHP 8.2+)
│   panoramas/                      │  Feltöltött 360° képek
│   .htaccess                      │  SPA routing + HTTPS + cache
│                                    │
│ MySQL 8.x adatbázis               │  phpMyAdmin-ból kezelhető
└──────────────────────────────────┘
          │
          │ OpenStreetMap tile-ok
          │ (egyetlen külső hívás)
          ▼
   tile.openstreetmap.org
```

## Amit a cPanel biztosít

- **phpMyAdmin** — adatbázis kezelés grafikus felületen
- **File Manager** — fájlok kezelése böngészőből (FTP alternatíva)
- **Let's Encrypt SSL** — egy kattintással, automatikus megújítás
- **Backup** — hosting provider biztosítja
- **Email** — ha szükséges
- **MultiPHP Manager** — PHP 8.2+ kiválasztás
- **Terminal** — SSH hozzáférés (ha engedélyezett, Composer futtatáshoz)

## Deploy folyamat

```
Fejlesztő gépe:
  1. npm run build           → dist/ (React frontend)
  2. npm run build:admin     → admin/ (React Admin)

cPanel-re feltöltés (FTP/SFTP):
  3. dist/ tartalom        → public_html/
  4. admin/                → public_html/admin/
  5. api/ (Laravel)        → public_html/api/
  6. panoramas/            → public_html/panoramas/  (chmod 755)

Egyszer, setup:
  7. cPanel MySQL → DB + user létrehozás
  8. cPanel Terminal → cd api && composer install
  9. config beállítás (DB credentials)
  10. Böngésző → install.php futtatás → séma létrehozás → TÖRLÉS
  11. SSL aktiválás (Let's Encrypt)
```

## cPanel-specifikus tudnivalók

| Szempont | Megoldás |
|---|---|
| DB név prefix | cPanel automatikusan: `cpaneluser_dbname` |
| PHP verzió | MultiPHP Manager → PHP 8.2+ kiválasztás |
| Upload limit | .htaccess + esetleg cPanel PHP INI Editor |
| mod_rewrite | Legtöbb tárhelyen aktív; ha nem → support |
| Mappa jogok | `panoramas/` → chmod 755 |
| SPA routing | .htaccess RewriteRule → index.html |
| HTTPS | Let's Encrypt → 1 kattintás |

## VPS miért lett kizárva

A VPS technikailag jobb lenne (szabadon választható stack, dedikált erőforrás), de:

- Az önkormányzati IT csapat **nem használ SSH-t/Docker-t** rendszeresen
- A karbantartási felelősség (OS frissítés, biztonsági patchek, backup, monitoring) **rájuk hárulna**
- Ha az IT-s kolléga elmegy, a **tudás elvész** — cPanel-t bárki átveszi, VPS-t nem
- A projekt mérete (< 50 checkpoint, < 500 panoráma) **nem igényli** a VPS erőforrásait

Ha a jövőben a forgalom kinövi a shared hosting-ot, a migráció lehetséges: a React frontend változatlan, a Laravel API minimális módosítással portolható VPS-re.
