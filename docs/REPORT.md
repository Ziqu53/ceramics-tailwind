# Практическая работа: Стилизация компонента карточки товара с помощью Tailwind CSS

**Проект:** `product-cards`. **Стек:** Next.js 16.5.2 (Turbopack), React 19, TypeScript, Tailwind CSS 4.3.3, App Router. **Среда:** Node.js 24.22.3, npm 11.19.1.  
**Статус:** `npm run lint`, `npm run typecheck`, `npm run build` — успешно; адаптивность и hover проверены в реальном Chrome (Playwright).

## 1. Подготовка проекта

```bash
npx create-next-app@latest product-cards --typescript --tailwind --app --eslint --no-src-dir --import-alias="@/*" --use-npm --yes
```

В `package.json`: Next.js 16.5.2, React 19.3.1, Tailwind CSS 4.3.3, `@tailwindcss/turbopack`; в `next.config.ts` подключён Turbopack-лоадер Tailwind. Первая строка `app/globals.css`:

```css
@import 'tailwindcss';
```

Она обязательна: без импорта Tailwind не сгенерирует утилитарные классы, и вёрстка потеряет стили. `@theme inline` и базовые стили задают светлый фон `#f7f7fa` и системный sans-serif шрифт.

## 2. Данные товаров — `data/products.ts`

```ts
export interface Product {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
}

export const products: Product[] = [
  { id: 1, image: "/images/plate-deep.jpg", title: "тарелка глубокая", description: "тарелка диаметром 30 см с высокими бортиками", price: 2500 },
  { id: 2, image: "/images/mug.jpg", title: "кружка", description: "кружка объемом 350 мл для самого вкусного кофе", price: 2000 },
  { id: 3, image: "/images/vase.jpg", title: "ваза", description: "ваза объемом 2 литра для ваших ярких букетов", price: 4000 },
  { id: 4, image: "/images/plate-flower.jpg", title: "тарелка объемная", description: "блюдце 20 см под разные вкусности", price: 3500 },
];
```

Импорт `import { products } from '@/data/products'` проходит TypeScript без ошибок. Изображения лежат в `public/images/` с именами из задания: `plate-deep.jpg`, `mug.jpg`, `vase.jpg`, `plate-flower.jpg` (600×600 JPG, собственные векторные иллюстрации керамики в пастельной палитре референса).

## 3. Компонент `components/ProductCard.tsx`

```tsx
import Image from "next/image";

export interface ProductCardProps {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
}

export default function ProductCard({ image, title, description, price }: ProductCardProps) {
  return (
    <article className="group flex w-full flex-col rounded-[28px] bg-white p-3.5 shadow-[...] ring-1 ring-black/[0.025] transition-transform duration-300 ease-out hover:-translate-y-1 sm:p-4">
      <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#eef3f6]">
        <Image src={image} alt={title} width={600} height={600} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.035]" />
      </div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
        <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#28242c]">{title}</h2>
        <p className="mt-2 max-w-[240px] text-[14px] leading-[1.45] text-[#716c77]">{description}</p>
        <p className="mt-2.5 text-[14px] leading-none text-[#2e2933]">{price} ₽</p>
        <button type="button" className="mt-4 inline-flex h-[34px] w-fit items-center justify-center rounded-full bg-[#102758] px-6 text-[10.5px] font-bold uppercase leading-none tracking-[0.055em] text-white shadow-[...] transition-colors duration-200 hover:bg-[#1b3d86] ...">в корзину</button>
      </div>
    </article>
  );
}
```

Компонент не знает, откуда пришли данные: он получает `image`, `title`, `description`, `price` через типизированные props. При изменении значения в массиве `products` карточка автоматически показывает новое значение без правок компонента. 

| Элемент | Ключевые классы Tailwind | Что регулирует |
|---|---|---|
| Карточка | `flex w-full flex-col rounded-[28px] bg-white p-3.5 sm:p-4 shadow-[…] ring-1` | Белый фон, скругление 28px, padding, мягкая тень |
| Подложка изображения | `relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#eef3f6]` | Квадрат 1:1, серо-голубая подложка, скругление 20px |
| Изображение | `h-full w-full object-contain` | Вписывание по центру без обрезки и искажений |
| Название | `text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#28242c]` | 22px, жирный, тёмный, нижний регистр данных |
| Описание | `mt-2 max-w-[240px] text-[14px] leading-[1.45] text-[#716c77]` | Серый цвет, интерлиньяж 1.45, переносы |
| Цена | `mt-2.5 text-[14px] leading-none text-[#2e2933]` | Тот же размер 14px, что у описания |
| Кнопка «в корзину» | `mt-4 h-[34px] w-fit rounded-full bg-[#102758] px-6 uppercase text-[10.5px] font-bold text-white transition-colors duration-200 hover:bg-[#1b3d86]` | Тёмно-синяя пилюля, белый текст, отступ от цены, hover |

## 4. Адаптивная сетка — `app/page.tsx`

```tsx
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
  {products.map((product) => (
    <ProductCard key={product.id} {...product} />
  ))}
</div>
```

- мобильные `<640px`: `grid-cols-1`, `gap-4` (16px);
- от `640px`: `sm:grid-cols-2`;
- от `1024px`: `lg:grid-cols-4`;
- контейнер: `mx-auto w-full max-w-[1180px]`, внешние отступы `px-4 sm:px-6 lg:px-8`, розовая секция `rounded-[24px] bg-[#fdebed] p-3.5 sm:p-4 lg:p-5`;
- ключ `key={product.id}` — стабильный уникальный id;

Кнопка «смотреть всю коллекцию» расположена под сеткой в отдельном `div` с `mt-8 sm:mt-9 lg:mt-10 flex justify-center`; классы `w-full sm:w-auto rounded-full bg-[#102758] px-8 sm:px-14 lg:px-20 py-2.5 uppercase text-white transition-colors duration-200 hover:bg-[#1b3d86]`. На мобильном она растянута на всю ширину контента, на планшете и ноутбуке центрирована и имеет увеличенные горизонтальные отступы.

## 5. Проверка адаптивности и состояний

Playwright/Chrome, production-сервер, реальные размеры viewport:

| Устройство | Ширина | Фактических колонок | Строк | Ширина карточки | Кнопка коллекции |
|---|---|---|---|---|---|
| iPhone SE | 375px | **1** (`grid-cols-1`) | 4 | 315px | 315px = ширина контейнера, `w-full` |
| iPad Mini | 768px | **2** (`sm:grid-cols-2`) | 2 | 336px | 289px, по центру |
| Laptop | 1280px | **4** (`lg:grid-cols-4`) | 1 | 273px | 337px, по центру |

- `document.documentElement.scrollWidth` равен 375 / 768 / 1280 — горизонтальной прокрутки нет.
- Все 4 изображения загружены (`naturalWidth > 0`), `object-fit: contain`.
- Вычисленные стили на 1280px: `h1` — 50px; карточка — `rgb(255,255,255)`, radius 28px; название — 22px, weight 700; описание и цена — 14px; кнопка — фон `rgb(16,39,88)`, `border-radius` pill, `transition-property` включает `background-color`.
- Hover кнопки коллекции: фон изменился с `rgb(16, 39, 88)` на `rgb(27, 61, 134)` после наведения.
- Ошибок `console.error`/`pageerror` нет.
- Скриншоты: `docs/screenshots/mobile-375.png`, `tablet-768.png`, `desktop-1280.png`. Логи: `docs/logs/browser-check.txt`, `build.txt`.

## 6. Краткое описание: самые полезные классы Tailwind (6 предложений)

Самые полезные классы в этой работе — `grid`, `grid-cols-1`, `sm:grid-cols-2` и `lg:grid-cols-4`: они позволяют одной разметке перестраиваться с одной колонки на телефоне на две на планшете и четыре на ноутбуке. Базовые утилиты `rounded-[28px]`, `rounded-[20px]`, `bg-white`, `p-3.5 sm:p-4` и `shadow-[…]` дали возможность точно повторить мягкие скругления, отступы и лёгкую карточную тень макета. Для изображений особенно пригодились `aspect-square`, `overflow-hidden`, `object-contain` и `transition-transform` с `group-hover:scale-[1.035]`: товар остаётся вписанным без обрезки и плавно реагирует на наведение. Типографика собрана из `text-[22px]`, `font-bold`, `leading-[1.15]`, `text-[14px]`, `leading-[1.45]` и `text-[#716c77]`, поэтому заголовок, описание и цена образуют понятную иерархию и совпадают по размерам с требованиями. Для кнопок ключевыми стали `rounded-full`, `bg-[#102758]`, `px-6 sm:px-14 lg:px-20`, `py-2.5`, `uppercase`, `transition-colors duration-200` и `hover:bg-[#1b3d86]`, обеспечивающие форму пилюли, контраст и плавную смену цвета при наведении. Наконец, `w-full sm:w-auto`, `max-w-[1180px] mx-auto` и адаптивные `px-4 sm:px-6 lg:px-8` помогли сделать кнопку коллекции во всю ширину на мобильном, а весь блок — аккуратно центрированным на больших экранах.

## 7. Ответы на вопросы самопроверки

1. **Зачем отдельный компонент?** Переиспользование и единый источник вёрстки: одну карточку можно отрисовать для любого числа товаров и в любом разделе; данные приходят через props, поэтому изменение массива не требует правок компонента. Компонент проще тестировать и сопровождать, а страница отвечает только за композицию и сетку.
2. **Классы адаптивной сетки 1 → 2 → 4.** `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4`. Базовый `grid-cols-1` действует на мобильных, `sm:` — от 640px, `lg:` — от 1024px (mobile-first).
3. **`object-contain` vs `object-cover`.** `contain` масштабирует изображение целиком, сохраняя пропорции, и может оставлять поля; `cover` заполняет контейнер с обрезкой выходящих частей. Для товара на однотонной подложке лучше `object-contain`, чтобы не потерять части изделия.
4. **Произвольное скругление.** Квадратные скобки: `rounded-[20px]` или `rounded-[28px]`; Tailwind сгенерирует соответствующее CSS-правило, даже если значения нет в стандартной шкале.
5. **Зачем `key`.** React использует стабильный ключ для идентификации элементов списка при согласовании (reconciliation). С `product.id` при добавлении/удалении/сортировке сохраняются правильные DOM-узлы и состояние; индекс или случайное значение могут привести к багам.
6. **Как проверить адаптивность без кода.** Открыть DevTools → Toggle device toolbar (Ctrl+Shift+M), выбрать Responsive и последовательно выставить ширину 375, 768 и 1280px; визуально проверить количество карточек в строке, ширину кнопки, отсутствие горизонтального скролла и переполнений.
7. **Что будет без `@import 'tailwindcss'`.** Утилитарные классы не сгенерируются: останется нестилизованная или частично стилизованная базовыми правилами разметка без сетки, цветов, скруглений и адаптивных вариантов. Импорт — обязательная точка входа Tailwind CSS v4.
