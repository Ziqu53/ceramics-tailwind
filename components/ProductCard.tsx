import Image from "next/image";

export interface ProductCardProps {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
}

export default function ProductCard({
  image,
  title,
  description,
  price,
}: ProductCardProps) {
  return (
    <article className="group flex w-full flex-col rounded-[28px] bg-white p-3.5 shadow-[0_10px_28px_rgba(67,55,79,0.055)] ring-1 ring-black/[0.025] transition-transform duration-300 ease-out hover:-translate-y-1 sm:p-4">
      <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#eef3f6]">
        <Image
          src={image}
          alt={title}
          width={600}
          height={600}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
        <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#28242c]">
          {title}
        </h2>
        <p className="mt-2 max-w-[240px] text-[14px] leading-[1.45] text-[#716c77]">
          {description}
        </p>
        <p className="mt-2.5 text-[14px] leading-none text-[#2e2933]">
          {price} ₽
        </p>
        <button
          type="button"
          className="mt-4 inline-flex h-[34px] w-fit items-center justify-center rounded-full bg-[#102758] px-6 text-[10.5px] font-bold uppercase leading-none tracking-[0.055em] text-white shadow-[0_4px_10px_rgba(16,39,88,0.16)] transition-colors duration-200 hover:bg-[#1b3d86] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102758] active:bg-[#0b1d46]"
        >
          в корзину
        </button>
      </div>
    </article>
  );
}
