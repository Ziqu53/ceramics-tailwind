# Форма · каталог керамики

Практическая работа **«Стилизация компонента карточки товара с помощью Tailwind CSS»**.

Next.js 16.5.2 · React 19 · TypeScript · Tailwind CSS 4.3.3 · App Router.

## Запуск

```bash
npm ci --legacy-peer-deps
npm run dev
```

Открыть http://localhost:3000. Production: `npm run build && npm start`.

## Структура

- `app/layout.tsx` — корневой layout, язык `ru`, метаданные.
- `app/globals.css` — первая строка `@import 'tailwindcss';`, базовые стили.
- `app/page.tsx` — заголовок «Дизайн», розовая секция, адаптивная сетка `.map()` и кнопка «смотреть всю коллекцию».
- `data/products.ts` — `interface Product` и типизированный массив из четырёх товаров.
- `components/ProductCard.tsx` — переиспользуемая карточка: props, `next/image`, Tailwind-классы, `object-contain`.
- `public/images/` — `plate-deep.jpg`, `mug.jpg`, `vase.jpg`, `plate-flower.jpg` (600×600): исходные векторные иллюстрации керамики, сохранённые в JPG.
- `docs/REPORT.md`, `docs/REPORT.pdf` — отчёт и краткое описание; `docs/screenshots/` — 375, 768 и 1280 px; `docs/logs/` — проверки.

## Адаптивность и проверки

```bash
npm run lint
npm run typecheck
npm run build
```

Проверено в Chrome: **375px — 1 колонка**, **768px — 2 колонки**, **1280px — 4 колонки**; на мобильном кнопка коллекции занимает всю ширину, на больших экранах центрирована. Hover меняет фон кнопки с `rgb(16, 39, 88)` на `rgb(27, 61, 134)` за `duration-200`.

## Просмотр коллекции

Нажмите на фотографию изделия или кнопку «Смотреть всю коллекцию», чтобы открыть галерею. Переключайте изделия стрелками. Сердечко на карточке добавляет товар в избранное. В корзине можно менять количество и удалять товары, итоговая стоимость пересчитывается автоматически.

Интерактивные элементы находятся в `components/Shop.tsx`, графика для шапки — в `components/Decor.tsx`. Корзина и избранное хранятся в состоянии React до обновления страницы. Оформление заказа и оплата не подключены.

[Каталог](docs/screenshots/desktop-1280.png) · [Планшет](docs/screenshots/tablet-768.png) · [Телефон](docs/screenshots/mobile-375.png) · [Галерея](docs/screenshots/gallery.png) · [Отчёт](docs/REPORT.pdf)

Основа проекта и изображения товаров — [oen23/nextnext](https://github.com/oen23/nextnext), коммит `67ff45b`. В `docs/logs/` сохранены результаты исходных проверок.
