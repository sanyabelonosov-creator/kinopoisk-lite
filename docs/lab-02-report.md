# Отчёт по лабораторной работе №2 — «Кинопоиск Lite»

- **Проект:** «Кинопоиск Lite» — учёт личной коллекции фильмов, оценок и статуса просмотра.
- **Цель:** создать первую главную страницу приложения, подключить асинхронные mock-данные и вывести их через `useState` и `useEffect`.
- **Репозиторий:** https://github.com/sanyabelonosov-creator/kinopoisk-lite
- **Ветка:** `лабораторная-работа-2`

## Mock-данные и хуки
- `src/mocks/moviesMock.ts` — массив из 6 фильмов и функция `getMoviesMock()`, возвращающая `Promise` с задержкой `700` мс через `setTimeout`.
- `useState` в `HomePage.tsx` хранит `movies` и `isLoading`.
- `useEffect` запускает `getMoviesMock()` один раз при монтировании компонента (`[]`) и содержит функцию очистки.

## Компоненты
- `src/components/PageHeader.tsx`
- `src/components/MovieStats.tsx`
- `src/components/MovieList.tsx`
- `src/components/MovieCard.tsx`
- `src/components/StatusBadge.tsx`
- `src/pages/HomePage.tsx`

## Команды запуска
```bash
npm install
npm run dev
npm run build
```
