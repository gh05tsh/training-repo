SZKOLENIE 4. GitHub Copilot dla deweloperów: od pierwszej podpowiedzi do bezpiecznej pracy z kodem
Czas trwania: do zaproponowania przez dostawcę na podstawie pełnego zakresu agendy i ćwiczeń praktycznych.
Grupa docelowa: deweloperzy, tech leadzi i osoby prowadzące code review; wymagane licencje GitHub Copilot i skonfigurowane IDE/repozytoria demonstracyjne.
Forma: 70% praktyka; praca na bezpiecznym repozytorium treningowym, bez sekretów i danych produkcyjnych.
4.1. Start i orientacja w narzędziu
Konfiguracja GitHub Copilot w firmowym IDE (np. Visual Studio / VS Code) i sprawdzenie dostępnych funkcji oraz polityk organizacyjnych.
Różnica: uzupełnianie kodu, chat, edycja wielu plików, tryb agenta i przegląd zmian; dobór trybu do poziomu ryzyka.
4.2. Praca na wymaganiu i kontekście repozytorium
Przełożenie opisu wymagania i kryteriów akceptacji na plan implementacji, pytania uzupełniające i proponowaną strukturę zmian.
Dobre prompty w kontekście kodu: cel, standardy projektu, kontrakt API, ograniczenia, istniejące wzorce i definicja ukończenia.
4.3. Implementacja, refaktoryzacja i dokumentacja
Wspólna implementacja niewielkiej funkcji w technologii zbliżonej do używanej przez zespół (np. .NET/C# lub TypeScript).
Refaktoryzacja istniejącej metody, wyjaśnienie nieznanego fragmentu kodu i aktualizacja dokumentacji technicznej.
Kontrola jakości: poprawność logiki, zgodność z architekturą, utrzymywalność i weryfikacja zmian przez autora.
4.4. Testy i debugowanie z Copilotem
Generowanie unit testów na podstawie kryteriów akceptacji; przypadki błędne, graniczne i negatywne.
Debugowanie błędu i interpretacja stack trace; odróżnienie hipotezy modelu od potwierdzonej przyczyny.
Uruchamianie testów i poprawa kodu na podstawie realnych wyników, zamiast bezkrytycznego przyjmowania sugestii.
4.5. Pull request i code review
Przygotowanie opisu zmiany, lista obszarów wymagających review i wykorzystanie dostępnych funkcji Copilota do przeglądu kodu.
Deweloper odpowiedzialny za decyzję i akceptację zmian; code review przez człowieka pozostaje obowiązkowe.
4.6. Bezpieczeństwo, IP i governance
Nieprzekazywanie tokenów, haseł, kluczy, danych osobowych, danych klientów i kodu objętego ograniczeniami poza zatwierdzonymi kanałami.
Ocena luk bezpieczeństwa w sugerowanym kodzie: walidacja wejścia, kontrola uprawnień, SQL injection, zależności i obsługa błędów.
Polityki Copilot: dopuszczone modele, funkcje i serwery MCP, zasady korzystania z zewnętrznych narzędzi, ochrona własności intelektualnej.
Content exclusion jako mechanizm pomocniczy, a nie pełna granica bezpieczeństwa; w szczególności ograniczenia wsparcia dla trybu agenta/CLI.
Ślady zmian, weryfikacja licencji i zależności, skanowanie kodu oraz procedura bezpiecznego przeglądu wygenerowanych rezultatów.
4.7. Warsztat końcowy i rezultat
Wykonanie przepływu end-to-end: wymaganie → plan → kod → testy → poprawki → PR z opisem ryzyk.
Rezultat: repozytorium ćwiczeniowe z przetestowaną zmianą oraz wspólna checklista standardu pracy z GitHub Copilot.