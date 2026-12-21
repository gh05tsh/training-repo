# Brief ćwiczenia: przypisywanie zadań

## Wymaganie

Użytkownicy zespołu chcą wskazać osobę odpowiedzialną za zadanie i filtrować listę po tej osobie. Dodaj do API opcjonalne pole `assignee`.

## Kryteria akceptacji

- `assignee` jest opcjonalny, po przycięciu białych znaków ma od 1 do 80 znaków.
- Można ustawić lub zmienić `assignee` przez `POST /api/tasks` i `PATCH /api/tasks/:id`.
- `GET /api/tasks?assignee=...` zwraca dopasowania bez rozróżniania wielkości liter.
- Brak parametru `assignee` nie zmienia dotychczasowego filtrowania.
- Niepoprawne wartości zwracają HTTP 400 w istniejącym formacie walidacji.
- Odpowiedź, typy, dokumentacja API i testy pozostają zgodne.
- Wartość jest zwykłym tekstem identyfikującym osobę; nie dodawaj logowania, zewnętrznego katalogu użytkowników ani danych osobowych do fixtures.

## Pytania do omówienia przed implementacją

1. Czy `assignee` ma być wyświetlane jako nazwa, czy jako stabilny identyfikator?
2. Czy `null` ma czyścić przypisanie w PATCH, czy do tego służy pusty tekst?
3. Czy wyszukiwanie ma obejmować częściowe dopasowanie, czy tylko pełną nazwę?

Uzgodnij decyzje z prowadzącym. Jeżeli grupa nie ma czasu na dyskusję, przyjmij tekstową wartość, `null` do wyczyszczenia i dopasowanie bez rozróżniania wielkości liter.

## Definicja ukończenia

- Kryteria akceptacji są pokryte testami pozytywnymi, negatywnymi i granicznymi.
- `npm test`, `npm run build` i `npm audit --audit-level=moderate` przechodzą.
- README/API docs i opis PR są zaktualizowane.
- Autor potrafi wyjaśnić wszystkie zmiany; review człowieka pozostaje obowiązkowe.
