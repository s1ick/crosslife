# CrossLife

[![Сборка и тесты](https://github.com/s1ick/crosslife/actions/workflows/build.yml/badge.svg)](https://github.com/s1ick/crosslife/actions/workflows/build.yml)

Приложение на Angular 21 для сравнения населения городов. На главной выберите минимум два города и ещё один для сравнения. Проверьте столбцы на диаграмме и скачайте PDF с численностью населения и графиком. Страница «Регионы» показывает описание города и карту.

[Локальный набор данных](services/data.json) содержит 20 городов. Это демонстрационные значения. Для фотографий и подложки OpenStreetMap нужен интернет. Список, диаграмма и PDF работают без внешних API.

## Запуск

```sh
npm ci
npm start
```

Команда `npm run build` создаёт production-сборку.
Компоненты можно открыть через `npm run storybook` или собрать отдельно командой `npm run build-storybook`.

## Проверка в Chromium

Используйте Node.js 24. После `npm ci` выполните `npx playwright install chromium`, затем `npm test`. Команда соберёт приложение и запустит браузерную проверку. Путь к установленному Chromium можно указать в `CHROMIUM_PATH`.

## Storybook 11

Каталог компонентов собирается через Vite. После `npm run build-storybook` выполните `node e2e/stories.cjs`. Тест открывает локальные примеры в Chromium и проверяет содержимое карточек, список, флажок, поле ввода и заблокированную кнопку.
