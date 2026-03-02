# Projekt szabályok

## Git workflow

### Conventional Commits
Minden commit üzenet a [Conventional Commits](https://www.conventionalcommits.org/) szabvány szerint:

```
<type>(<scope>): <description>

[optional body]

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>
```

**Típusok:**
- `feat` — új funkció
- `fix` — hibajavítás
- `refactor` — kód átszervezés (funkció változás nélkül)
- `style` — formázás, CSS, vizuális változás
- `test` — teszt hozzáadás/módosítás
- `docs` — dokumentáció
- `chore` — build, config, dependency változás
- `perf` — teljesítmény javítás

**Scope példák:** `map`, `panorama`, `theme`, `i18n`, `api`, `admin`, `docker`

### Atomic commits
- Egy commit = egy logikai egység
- NE kombináljunk össze nem kapcsolódó változásokat
- Inkább több kis commit, mint egy nagy

### Git Flow (strict)
- `main` — production-ready, csak merge-ek
- `develop` — integráció, feature branch-ek ide merge-elnek
- `feature/<name>` — új funkciók (`develop`-ból ágazik, `develop`-ba merge-el)
- `fix/<name>` — hibajavítások
- `hotfix/<name>` — sürgős javítás (`main`-ből ágazik, `main` + `develop`-ba merge-el)
- `release/<version>` — kiadás előkészítés

**Sorrend:** feature branch → develop → release → main

### Branch naming
- Angol, kisbetűs, kötőjeles: `feature/panorama-loading-animation`
- Rövid és leíró

## Fejlesztési módszertan

### TDD (Test-Driven Development)
1. **Red** — Írj egy bukó tesztet
2. **Green** — Írd meg a minimális kódot ami átmegy
3. **Refactor** — Tisztítsd meg a kódot, tesztek maradjanak zöldek

**Kivétel:** Mockup / prototípus kód (UI layout, vizuális kísérletezés) — ezeknél nem kötelező a TDD, de a végleges implementáció előtt tesztek kellenek.

### Teszt elvárások
- Frontend: Vitest + React Testing Library
- Backend: PHPUnit (Laravel)
- Minden `feat` és `fix` commit-hoz tartozzon teszt
