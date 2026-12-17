import Image from "next/image";
import { AddButton, Favorite, OpenProduct } from "./Shop";

export interface ProductCardProps {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
}

export default function ProductCard({ id, image, title, description, price }: ProductCardProps) {
  return (
    <article className="group flex w-full flex-col rounded-[28px] bg-white p-3.5 shadow-[0_10px_28px_rgba(67,55,79,0.055)] ring-1 ring-black/[0.025] transition-transform duration-300 ease-out hover:-translate-y-1 sm:p-4">
      <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#eef3f6]">
        <Image src={image} alt={title} width={600} height={600}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.035]" />
        <OpenProduct id={id} title={title} />
        <Favorite id={id} title={title} />
      </div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
        <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.025em] text-[#28242c]">{title}</h2>
        <p className="mt-2 max-w-[240px] text-[14px] leading-[1.45] text-[#716c77]">{description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
          <p className="text-[14px] font-semibold leading-none text-[#2e2933]">{price} ₽</p>
          <AddButton id={id} />
        </div>
      </div>
    </article>
  );
}
