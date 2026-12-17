"use client";

import Image from "next/image";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { products } from "@/data/products";
import { Flower, Icon } from "./Decor";

type View = "collection" | "favorites" | "bag";
type Quantities = Record<number, number>;
interface ShopState {
  bag: Quantities;
  favorites: number[];
  changeQuantity: (id: number, delta: number) => void;
  toggleFavorite: (id: number) => void;
  open: (view: View, index?: number) => void;
}

const ShopContext = createContext<ShopState | null>(null);
function useShop() {
  const state = useContext(ShopContext);
  if (!state) throw new Error("Missing Shop provider");
  return state;
}

export function Favorite({ id, title }: { id: number; title: string }) {
  const { favorites, toggleFavorite } = useShop();
  const active = favorites.includes(id);
  return (
    <button type="button" className="heart" aria-label={`Избранное — ${title}`}
      aria-pressed={active} onClick={() => toggleFavorite(id)}>
      <Icon name="heart" filled={active} />
    </button>
  );
}

export function AddButton({ id }: { id: number }) {
  const { bag, changeQuantity, open } = useShop();
  return (
    <button type="button" onClick={() => bag[id] ? open("bag") : changeQuantity(id, 1)}
      className="inline-flex h-[34px] w-fit items-center justify-center rounded-full bg-[#102758] px-6 text-[10.5px] font-bold uppercase leading-none tracking-[0.055em] text-white transition-colors duration-200 hover:bg-[#1b3d86] active:bg-[#0b1d46]">
      {bag[id] ? "в корзине ✓" : "в корзину"}
    </button>
  );
}

export function OpenProduct({ id, title }: { id: number; title: string }) {
  const { open } = useShop();
  return (
    <button type="button" aria-label={`Посмотреть — ${title}`} className="absolute inset-0 rounded-[20px]"
      onClick={() => open("collection", products.findIndex((product) => product.id === id))} />
  );
}

export function CollectionButton() {
  const { open } = useShop();
  return (
    <button type="button" onClick={() => open("collection")}
      className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#102758] px-8 py-2.5 text-[11px] font-bold uppercase leading-none tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#1b3d86] active:bg-[#0b1d46] sm:w-auto sm:px-14 lg:px-20">
      смотреть всю коллекцию
    </button>
  );
}

export default function Shop({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<View>("collection");
  const [index, setIndex] = useState(0);
  const [bag, setBag] = useState<Quantities>({});
  const [favorites, setFavorites] = useState<number[]>([]);
  const product = products[index];
  const count = Object.values(bag).reduce((sum, n) => sum + n, 0);
  const items = products.filter((p) => view === "bag" ? bag[p.id] : favorites.includes(p.id));
  const total = items.reduce((sum, p) => sum + p.price * (bag[p.id] || 0), 0);

  function open(next: View, start = 0) {
    setIndex(start);
    setView(next);
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  function toggleFavorite(id: number) {
    setFavorites((ids) => ids.includes(id) ? ids.filter((n) => n !== id) : [...ids, id]);
  }
  function changeQuantity(id: number, delta: number) {
    setBag((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) }));
  }

  return (
    <ShopContext.Provider value={{ bag, favorites, changeQuantity, toggleFavorite, open }}>
      <header className="topline">
        <div className="wordmark">
          <svg width="37" height="37" viewBox="-51 -51 102 102" fill="#102758" aria-hidden="true">
            <Flower inner="#ffb6c8" />
          </svg>
          Форма
        </div>
        <div className="shop-tools">
          <button type="button" aria-label={`Избранное, ${favorites.length}`} onClick={() => open("favorites")}>
            <Icon name="heart" /><span>Избранное</span>{favorites.length > 0 && <b>{favorites.length}</b>}
          </button>
          <button type="button" aria-label={`Корзина, ${count}`} onClick={() => open("bag")}>
            <Icon name="bag" /><span>Корзина</span><b aria-live="polite">{count}</b>
          </button>
        </div>
      </header>
      {children}
      <dialog ref={dialog} aria-labelledby="modal-heading" onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <div className="sheet">
          <div className="sheet-head">
            <h2 id="modal-heading">{{ collection: "Вся коллекция", bag: "Корзина", favorites: "Избранное" }[view]}</h2>
            <button type="button" aria-label="Закрыть" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          </div>
          {view === "collection" ? (
            <div className="gallery" aria-live="polite">
              <div className="relative">
                <Image src={product.image} width={600} height={600} alt={product.title} />
                <Favorite id={product.id} title={product.title} />
              </div>
              <div className="pager">
                <button aria-label="Предыдущий товар" onClick={() => setIndex((index + products.length - 1) % products.length)}>←</button>
                <span>{index + 1} / {products.length}</span>
                <button aria-label="Следующий товар" onClick={() => setIndex((index + 1) % products.length)}>→</button>
              </div>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <div className="sheet-foot"><strong>{product.price} ₽</strong><AddButton id={product.id} /></div>
            </div>
          ) : (
            <>
              {items.length === 0 && <p className="my-8 text-center">{view === "bag" ? "В корзине пока пусто" : "Нажмите на сердечко, чтобы сохранить товар"}</p>}
              {items.map((item) => (
                <div className="item" key={item.id}>
                  <Image src={item.image} alt={item.title} width={84} height={84} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.price} ₽</p>
                    {view === "bag" ? (
                      <div className="stepper">
                        <button aria-label={`Уменьшить — ${item.title}`} onClick={() => changeQuantity(item.id, -1)}>−</button>
                        <span>{bag[item.id]}</span>
                        <button aria-label={`Увеличить — ${item.title}`} onClick={() => changeQuantity(item.id, 1)}>+</button>
                      </div>
                    ) : <AddButton id={item.id} />}
                  </div>
                  <button aria-label={`Убрать — ${item.title}`} onClick={() => view === "bag" ? changeQuantity(item.id, -bag[item.id]) : toggleFavorite(item.id)}><Icon name="close" /></button>
                </div>
              ))}
              {view === "bag" && count > 0 && <div className="sheet-foot"><strong>Итого</strong><strong>{total} ₽</strong></div>}
              <button type="button" className="return" onClick={() => dialog.current?.close()}>К каталогу</button>
            </>
          )}
        </div>
      </dialog>
    </ShopContext.Provider>
  );
}
