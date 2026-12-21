# Warsztat GitHub Copilot: Tasks API

Bezpieczne repozytorium treningowe do ćwiczenia pracy z GitHub Copilot: od analizy wymagania i planowania, przez implementację i testy, po PR oraz przegląd ryzyka. Aplikacja to API do zarządzania zadaniami napisana w TypeScript. Dane są syntetyczne i przechowywane w pamięci procesu.

## Wymagania i uruchomienie

- Node.js 20 lub nowszy
- npm
- Zatwierdzona przez organizację licencja Copilot i skonfigurowane IDE do ćwiczeń Copilot

```bash
npm ci
npm run dev
```

API działa pod `http://localhost:3000`. Port można zmienić przez zmienną `PORT`. Przykładową konfigurację pokazuje `.env.example`; nie umieszczaj sekretów w repozytorium.

## API

| Metoda | Ścieżka | Opis |
| --- | --- | --- |
| `GET` | `/health` | Kontrola działania |
| `GET` | `/api/tasks` | Lista z filtrowaniem, sortowaniem i paginacją |
| `GET` | `/api/tasks/summary` | Liczby zadań według statusu i priorytetu oraz zaległe zadania |
| `GET` | `/api/tasks/:id` | Pobranie zadania |
| `POST` | `/api/tasks` | Utworzenie zadania |
| `PATCH` | `/api/tasks/:id` | Aktualizacja pól zadania |
| `DELETE` | `/api/tasks/:id` | Usunięcie zadania |

Przykład:

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Przygotować warsztat","priority":"high","tags":["training"]}'
```

Lista obsługuje parametry `status` (`todo`, `in_progress`, `done`), `priority` (`low`, `medium`, `high`), `q` (wyszukiwanie w tytule i opisie), `tag`, `page`, `pageSize` (maks. 100), `sortBy` (`createdAt`, `dueDate`, `priority`, `title`) i `sortOrder` (`asc`, `desc`). Niepoprawne dane zwracają HTTP 400 z opisem błędów pól; brak zadania zwraca HTTP 404.

## Weryfikacja

```bash
npm test
npm run build
npm audit
```

GitHub Actions uruchamia testy, build i audyt zależności dla Node.js 20 i 22. Osobny workflow CodeQL analizuje kod TypeScript przy zmianach w `main`/PR-ach i cyklicznie.

## Materiały szkoleniowe

- [Agenda](AGENDA.md) — zakres szkolenia.
- [Przewodnik i harmonogram warsztatu](docs/workshop.md) — proponowany dzień szkoleniowy, ćwiczenia i rezultat.
- [Brief ćwiczenia](docs/exercise-brief.md) — wymaganie do przepływu end-to-end.
- [Checklista bezpieczeństwa i review](docs/safety-and-review.md) — zasady bezpiecznej pracy i oceny zmian.
- [.github/copilot-instructions.md](.github/copilot-instructions.md) — wskazówki repozytorium dla Copilota.
- [Workflow CodeQL](.github/workflows/codeql.yml) — automatyczna analiza statyczna kodu.

## Ograniczenia demonstracyjnej aplikacji

Repozytorium jest przeznaczone do nauki, nie do wdrożenia produkcyjnego. Zadania są przechowywane w pamięci i znikają po restarcie; autoryzacja i trwały magazyn danych są celowymi rozszerzeniami ćwiczeń.
