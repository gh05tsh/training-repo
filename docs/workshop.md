# Przewodnik po szkoleniu GitHub Copilot

## Proponowany czas i forma

Zakres odpowiada jednodniowemu szkoleniu: **7 godzin zajęć merytorycznych plus przerwy**. Z 420 minut agendy około 315 minut (75%) to ćwiczenia praktyczne, co spełnia założenie minimum 70% praktyki.

Szkolenie jest przeznaczone dla deweloperów, tech leadów i osób prowadzących code review. Uczestnicy powinni mieć licencje GitHub Copilot, skonfigurowane IDE i dostęp do zatwierdzonych ustawień organizacji. Ćwiczenia wykonujemy wyłącznie na tym repozytorium i danych syntetycznych.

## Agenda

| Moduł | Czas | Praktyka | Zakres i rezultat |
| --- | ---: | ---: | --- |
| 4.1. Start i orientacja w narzędziu | 30 min | 15 min | Sprawdzenie VS Code lub Visual Studio, dostępnych funkcji i polityk. Uczestnicy porównują uzupełnianie kodu, chat, edycję wielu plików, tryb agenta i code review oraz dobierają tryb do ryzyka zadania. |
| 4.2. Wymaganie i kontekst repozytorium | 45 min | 35 min | Praca z [briefem ćwiczenia](exercise-brief.md): kryteria akceptacji, pytania uzupełniające, plan zmian i prompt uwzględniający standardy repozytorium. |
| 4.3. Implementacja, refaktoryzacja i dokumentacja | 90 min | 75 min | Implementacja funkcji w TypeScript, wyjaśnienie istniejącego kodu, mała refaktoryzacja i aktualizacja dokumentacji. Autor weryfikuje każdą zmianę. |
| 4.4. Testy i debugowanie | 75 min | 60 min | Projektowanie testów pozytywnych, negatywnych i granicznych. Debugowanie kontrolowanego błędu na podstawie stack trace i rzeczywistych wyników testów. |
| 4.5. Pull request i code review | 60 min | 50 min | Przygotowanie PR, opisu ryzyk i listy obszarów do review. Copilot może wspierać przegląd; decyzja i akceptacja należą do człowieka. |
| 4.6. Bezpieczeństwo, IP i governance | 60 min | 35 min | Przegląd walidacji wejścia, uprawnień, zależności i obsługi błędów; ćwiczenie z checklistą bezpieczeństwa oraz zasadami organizacji. |
| 4.7. Warsztat końcowy | 60 min | 45 min | Pełny przepływ: wymaganie → plan → kod → testy → poprawki → PR z opisem ryzyk. Każdy zespół przedstawia rezultat i checklistę weryfikacji. |
| **Razem** | **420 min** | **315 min** | **7 godzin zajęć; 75% czasu przeznaczone na praktykę.** |

## Ćwiczenia

### Ćwiczenie główne: przypisywanie zadań

Użyj briefu z [docs/exercise-brief.md](exercise-brief.md). Przed edycją kodu:

1. Poproś Copilota o mapę przepływu żądania przez route, service i repository.
2. Poproś o plan zmian i przypadki testowe; nie pozwól mu od razu edytować plików.
3. Doprecyzuj niejednoznaczności i uzgodnij kryteria akceptacji.
4. Wdrażaj zmianę etapami, uruchamiaj testy po każdej istotnej zmianie.
5. Poproś o review diffu, zweryfikuj każdą uwagę i przygotuj PR.

Przykładowy prompt planistyczny:

> Przeczytaj brief ćwiczenia i prześledź aktualny przepływ obsługi zadań. Nie edytuj jeszcze plików. Przygotuj plan plik po pliku, pytania wymagające decyzji, przypadki negatywne i graniczne oraz testy akceptacyjne. Uwzględnij istniejące instrukcje repozytorium i nie dodawaj zależności bez uzasadnienia.

### Refaktoryzacja i wyjaśnianie kodu

- Poproś o wyjaśnienie wybranej metody w `src/task-service.ts`; sprawdź wyjaśnienie w kodzie i testach.
- Poproś o wskazanie refaktoryzacji o małym ryzyku, bez zmiany kontraktu API.
- Wymagaj testu chroniącego zachowanie przed i po refaktoryzacji.
- Porównaj propozycję Copilota z aktualnym wzorcem repozytorium.

### Testy i debugowanie

- Poproś o testy dla błędnego statusu, niepoprawnej daty, pustego tytułu, pustej strony wyników i aktualizacji nieistniejącego zadania.
- Odczytaj rzeczywisty wynik testu lub stack trace i poproś o hipotezy przyczyny, rozdzielając je od potwierdzonych faktów.
- Nie akceptuj poprawki, dopóki test odtwarzający błąd nie przejdzie.

Ćwiczenie z kontrolowanym błędem wykonuj na osobnej, tymczasowej gałęzi. Prowadzący wprowadza regresję w filtrowaniu tagów, usuwając normalizację wielkości liter parametru `tag`, i uruchamia `npm test`; test z parametrem `tag=TRAINING` powinien zawieść. Uczestnicy analizują rzeczywisty błąd, proszą Copilota o hipotezy i potwierdzają przyczynę w teście oraz kodzie przed poprawką.

### Bezpieczeństwo i governance

Pracuj według [checklisty bezpieczeństwa i review](safety-and-review.md). Używaj tylko syntetycznych danych. Nie wklejaj sekretów, danych osobowych, danych klientów ani ograniczonego kodu do promptów. Uruchom `npm audit` i przejrzyj wyniki CodeQL. Ustawienia modeli, polityki, MCP i content exclusion sprawdzaj w zatwierdzonym środowisku organizacji; sama instrukcja repozytorium nie jest granicą bezpieczeństwa.

### Rezultat końcowy

Każdy zespół przedstawia zmianę w PR zawierającym:

- wymaganie i kryteria akceptacji;
- krótkie podsumowanie implementacji;
- uruchomione testy i ich wynik;
- znane ograniczenia oraz ocenę ryzyka;
- listę elementów, które musiał zweryfikować człowiek.

## Checklista uczestnika

- Czy sprawdziłem istniejące wzorce, zanim zaproponowałem nową abstrakcję?
- Czy potrafię wyjaśnić każdą zaakceptowaną zmianę?
- Czy testy obejmują sukces, błędy i granice?
- Czy sprawdziłem kontrakt API, walidację, zależności i obsługę błędów?
- Czy nie przekazałem Copilotowi danych lub kodu poza zatwierdzonym zakresem?
- Czy review wykonał człowiek, a nie tylko Copilot?
