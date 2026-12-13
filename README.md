# io-projekt-aplikacja – TaskFlow

TaskFlow to prosta aplikacja webowa do zarządzania zadaniami, napisana w czystym HTML5, CSS3 i JavaScript (bez bibliotek i bez serwera). Powstała na Laboratorium 2 z Inżynierii Programowania.

- **Wersja online (GitHub Pages):** https://medykos-web.github.io/io-projekt-aplikacja/
- **Tablica Kanban (Trello):** Projekt_IO_Kanban

## Funkcje (wymagania funkcjonalne)

| ID | Wymaganie | Priorytet | SP |
|----|-----------|-----------|----|
| FR-01 | Dodawanie zadania (tytuł, opis, priorytet, termin) | Wysoki | 3 |
| FR-02 | Lista zadań z oznaczeniem priorytetu i terminu | Wysoki | 2 |
| FR-03 | Oznaczanie zadania jako wykonanego | Wysoki | 1 |
| FR-04 | Trwały zapis w `localStorage` | Wysoki | 2 |
| FR-05 | Edycja zadania | Średni | 3 |
| FR-06 | Usuwanie zadania z potwierdzeniem | Średni | 2 |
| FR-07 | Filtrowanie wg statusu i priorytetu | Średni | 3 |
| FR-08 | Wyszukiwanie po tytule i opisie | Niski | 2 |
| FR-11 | Tryb ciemny (zapamiętywany, domyślnie wg systemu) | Niski | 2 |

## Uruchomienie lokalne

Wystarczy otworzyć `index.html` w przeglądarce albo użyć rozszerzenia Live Server w VS Code.

## Struktura

```
index.html   – struktura strony (formularz, lista, filtry)
style.css    – wygląd, układ responsywny
app.js       – logika aplikacji (stan, localStorage, renderowanie)
docs/        – prompty użyte do wygenerowania kodu
```

## Przepływ pracy

Zadania są prowadzone na tablicy Kanban (Backlog → To Do → In Progress [WIP: 3] → QA/Review → Done). Każda nowa funkcja powstaje na osobnej gałęzi `feature/...` i trafia do `main` przez Pull Request z code review.
