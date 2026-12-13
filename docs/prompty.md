# Prompty użyte do wygenerowania aplikacji (Zadanie 2)

Asystent AI: Claude (Anthropic). Prompty powstały na podstawie kart z kolumny **To Do** na tablicy Trello (FR-01 – FR-08).

## Prompt 1 – kontekst i architektura

> Jesteś doświadczonym front-end developerem. Napisz aplikację webową „TaskFlow” do zarządzania zadaniami w czystym HTML5, CSS3 i JavaScript (bez frameworków i bez backendu). Kod podziel na trzy pliki: index.html, style.css, app.js. Interfejs po polsku. Aplikacja ma działać po otwarciu index.html w przeglądarce i być gotowa do publikacji na GitHub Pages.

## Prompt 2 – wymagania funkcjonalne z karty To Do

> Aplikacja ma realizować następujące wymagania (każde z kryteriami akceptacji):
> - FR-01 Dodawanie zadania: formularz z polami tytuł (wymagany, komunikat przy pustym polu), opis, priorytet (wysoki/średni/niski), termin. Po dodaniu formularz się czyści.
> - FR-02 Lista zadań: tytuł, opis, kolorowe oznaczenie priorytetu, termin; zadania po terminie wyróżnione; komunikat przy pustej liście.
> - FR-03 Checkbox „wykonane”, wykonane zadanie przekreślone i wyszarzone, z możliwością cofnięcia.
> - FR-04 Zapis w localStorage po każdej zmianie; uszkodzone dane nie mogą zablokować aplikacji.
> - FR-05 Edycja zadania w tym samym formularzu, z przyciskiem Anuluj.
> - FR-06 Usuwanie z potwierdzeniem.
> - FR-07 Filtry: status (wszystkie/aktywne/wykonane) i priorytet, działające łącznie.
> - FR-08 Wyszukiwanie po tytule i opisie w trakcie pisania, bez rozróżniania wielkości liter.

## Prompt 3 – jakość i UI

> Zadbaj o przejrzysty, nowoczesny wygląd (karty, zaokrąglenia, kolory priorytetów), układ responsywny (telefon < 760 px), dostępność (etykiety pól, aria-label, widoczny focus) i bezpieczeństwo: tekst wpisany przez użytkownika ma być escapowany przed wstawieniem do HTML (ochrona przed XSS). Kod skomentuj, zaznaczając, który fragment realizuje które wymaganie (FR-xx).

## Prompt 4 – testy

> Przygotuj listę przypadków testowych do ręcznego sprawdzenia w przeglądarce dla każdego wymagania FR-01 – FR-08.

## Weryfikacja

Kod przetestowano lokalnie w przeglądarce Chrome (scenariusze: walidacja pustego tytułu, dodanie 4 zadań, oznaczenie wykonanego, odświeżenie strony, filtry, wyszukiwanie, edycja, usuwanie, próba XSS `<img onerror>`, uszkodzony localStorage, widok mobilny 390 px). Wszystkie scenariusze zakończone powodzeniem, brak błędów w konsoli.
