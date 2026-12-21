# Bezpieczeństwo, IP i przegląd zmian

## Zasady pracy na szkoleniu

- Używaj wyłącznie tego repozytorium, syntetycznych zadań i zatwierdzonego środowiska organizacji.
- Nie wklejaj tokenów, haseł, kluczy, danych osobowych, danych klientów ani kodu objętego ograniczeniami do promptów, czatu lub zewnętrznych narzędzi.
- Korzystaj tylko z modeli, funkcji IDE, serwerów MCP i integracji zatwierdzonych przez organizację.
- Sprawdź politykę IP i licencji obowiązującą w organizacji; review Copilota nie zastępuje weryfikacji pochodzenia ani licencji zależności.
- Content exclusion jest mechanizmem pomocniczym, nie pełną granicą bezpieczeństwa. Przed ćwiczeniem sprawdź jego aktualny zakres dla używanego IDE i trybu; nie zakładaj, że chroni każdy tryb agenta lub CLI.
- Sugestie Copilota są niezweryfikowanym kodem. Nie uruchamiaj nieznanych poleceń ani nie akceptuj zmian bez zrozumienia ich skutków.

## Checklista review kodu

- **Wejście:** Czy body i query API są walidowane? Czy przypadki błędne i graniczne mają testy?
- **Uprawnienia:** Jeśli ćwiczenie dodaje użytkowników lub role, czy operacje są autoryzowane po stronie serwera? Sam identyfikator z żądania nie potwierdza uprawnień.
- **Dane i błędy:** Czy API nie ujawnia sekretów, danych prywatnych ani szczegółów wewnętrznych wyjątków?
- **Baza danych:** Jeśli ćwiczenie dodaje SQL, czy zapytania używają parametrów zamiast konkatenacji tekstu?
- **Zależności:** Czy nowa zależność jest konieczna, utrzymywana i zgodna z polityką licencji? Czy `npm audit --audit-level=moderate` przechodzi?
- **Zmiana:** Czy zachowano kontrakt API i istniejące wzorce? Czy dokumentacja i opis PR odpowiadają diffowi?
- **Odpowiedzialność:** Czy autor ręcznie sprawdził diff, uruchomił testy i potrafi uzasadnić akceptację? Zatwierdzenie przez człowieka jest wymagane.

## Zakres tego repozytorium

Aplikacja jest demonstracją szkoleniową, a nie systemem produkcyjnym. Nie zawiera autoryzacji, trwałego magazynu danych ani sekretów. Dodanie którejkolwiek z tych funkcji wymaga osobnego wymagania, modelu zagrożeń i testów.
