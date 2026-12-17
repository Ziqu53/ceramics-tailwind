import ProductCard from "@/components/ProductCard";
import Shop, { CollectionButton } from "@/components/Shop";
import { HeaderArt } from "@/components/Decor";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f7f7fa] px-4 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1180px]">
        <Shop>
          <main>
            <div className="banner">
              <div className="relative z-10">
                <p className="edition">Коллекция № 01</p>
                <h1 className="text-[38px] leading-none sm:text-[44px] lg:text-[50px]">Дизайн</h1>
                <p className="subtitle">Керамика для дома</p>
              </div>
              <HeaderArt />
            </div>
            <section aria-label="Коллекция керамической посуды"
              className="rounded-[24px] bg-[#fdebed] p-3.5 pb-9 sm:p-4 sm:pb-10 lg:p-5 lg:pb-11">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
              <div className="collection-bar mt-8 flex justify-center sm:mt-9 lg:mt-10">
                <CollectionButton />
              </div>
            </section>
          </main>
        </Shop>
      </div>
    </div>
  );
}
