import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f7f7fa] px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
      <main className="mx-auto w-full max-w-[1180px]">
        <h1 className="mb-6 text-[38px] font-bold leading-none tracking-[-0.04em] text-[#29262e] sm:text-[44px] lg:mb-8 lg:text-[50px]">
          Дизайн
        </h1>

        <section
          aria-label="Коллекция керамической посуды"
          className="rounded-[24px] bg-[#fdebed] p-3.5 pb-9 sm:p-4 sm:pb-10 lg:p-5 lg:pb-11"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <div className="mt-8 flex justify-center sm:mt-9 lg:mt-10">
            <button
              type="button"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#102758] px-8 py-2.5 text-[11px] font-bold uppercase leading-none tracking-[0.06em] text-white shadow-[0_5px_14px_rgba(16,39,88,0.18)] transition-colors duration-200 hover:bg-[#1b3d86] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102758] active:bg-[#0b1d46] sm:w-auto sm:px-14 lg:px-20"
            >
              смотреть всю коллекцию
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
