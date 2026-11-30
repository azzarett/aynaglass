# AynaGlass

Адаптивный каталог листовых зеркал на React, TypeScript и Vite. Каталог содержит оттенки, форматы листов, размерные схемы и описание производства. Проект работает как статический сайт.

## Запуск

Используйте Node.js 22.17 и npm.

```sh
npm ci
npm run dev
```

Команда `npm run build` проверяет типы и создаёт каталог `dist`. Для локального просмотра сборки выполните `npm run preview`.

## Структура

В `src/common` находятся базовые стили и компоненты shadcn/ui. В `src/features/home` собрана главная страница, в `src/features/catalog` — описания оттенков, характеристики и размерный чертёж. Фотографии хранятся в `public/images`.

## Render

В корне находится Blueprint для статического сайта `aynaglass`, который собирает ветку `main` и публикует содержимое `dist`.

[Развернуть на Render](https://render.com/deploy?repo=https://github.com/azzarett/aynaglass)
