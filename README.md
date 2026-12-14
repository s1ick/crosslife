# CrossLife

[![Сборка и тесты](https://github.com/s1ick/crosslife/actions/workflows/build.yml/badge.svg)](https://github.com/s1ick/crosslife/actions/workflows/build.yml)

Приложение на Angular 21 для сравнения населения городов. На главной выберите минимум два города и ещё один для сравнения. Проверьте столбцы на диаграмме и скачайте PDF с численностью населения и графиком. Страница «Регионы» показывает описание города и карту.

[Локальный набор данных](services/data.json) содержит 20 городов. Это демонстрационные значения. Для фотографий и подложки OpenStreetMap нужен интернет. Список, диаграмма и PDF работают без внешних API.

## Как устроен проект

- [Выбор городов](src/app/pages/home/home.component.ts) — разделяет группы городов и разрешает экспорт после корректного выбора.
- [Экспорт PDF](src/app/pages/home/report.ts) — формирует документ из диаграммы и подписей с кириллицей, используя Canvas и jsPDF.
- [Проверка приложения](e2e/smoke.cjs) — проверяет выбор городов, скачивание PDF, переход к карте и мобильную вёрстку.
- [Проверка Storybook](e2e/stories.cjs) — открывает шесть примеров из статической сборки и проверяет разметку компонентов.

## Запуск

```sh
npm ci
npm start
```

Команда `npm run build` создаёт production-сборку.
Компоненты можно открыть через `npm run storybook` или собрать отдельно командой `npm run build-storybook`.

## Проверка в Chromium

После установки зависимостей на Node.js 24 выполните

```sh
npx playwright install chromium
npm test
```

Команда `npm test` собирает приложение и проверяет его в Chromium. Для запуска с установленным браузером задайте `CHROMIUM_PATH`.

### Storybook 11

Запустите `npm run storybook` для разработки. Для проверки каталога на Vite выполните `npm run build-storybook`, затем `node e2e/stories.cjs`.
