"use client"
import { useCart } from "@/hooks/useCart";
import { useConfirm } from "@/hooks/useConfirm";
import Image from "next/image"
import Link from "next/link"

export default function ProductV2({ product }) {
  const { cart, addToCart, clearCart } = useCart();
  const { setIsVisible } = useConfirm();

  const newCategory = product.categoria.split("").map((char, index) => {
    if(index === 0) return char.toUpperCase();
    return char;
  }).join("");

  const newPrice = product.precio.toString().includes(".") ? 
  product.precio.toString().replace(".", ",") : product.precio.toString();

  return (
    <section 
    className="flex flex-col justify-center items-center p-4 w-full min-[450px]:max-w-52
    bg-white rounded-2xl border border-neutral-200 shadow-sm transition
    hover:shadow-lg hover:-translate-y-1 truncate">
      <Link href={`/${product.id}`}>
        <Image
        className="object-cover h-[300px] min-[450px]:h-[200px] min-[450px]:object-contain"
        src={product.imagen.src}
        width={370}
        height={270}
        alt={product.nombre}/>
      </Link>
      
      <div className="flex justify-between items-center gap-2 w-full mt-6 min-[450px]:mt-0
      min-[450px]:flex-col min-[450px]:items-start">
        <Link href={`/${product.id}`} className="text-base min-[450px]:text-sm">
          <p className="font-bold">{product.nombre}</p>
          <p className="text-black opacity-60 font-bold">{newCategory}</p>
          <p className="opacity-75">{`${newPrice}€`}</p>
        </Link>
        <div className="min-[450px]:w-full">
          <button className="w-full flex justify-between items-center gap-3
          bg-[#A0BBF2] px-3 py-1.5 rounded-lg font-bold transition hover:bg-[#8aaaec] active:scale-95 min-[450px]:justify-center"
          onClick={() => {
              addToCart(product);
              setIsVisible(true);
              setTimeout(() => setIsVisible(false), 3000)
            }
          }>
            Añadir 
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 16C14.89 16 14 16.89 14 18C14 18.5304 14.2107 19.0391 14.5858 19.4142C14.9609 19.7893 15.4696 20 16 20C16.5304 20 17.0391 19.7893 17.4142 19.4142C17.7893 19.0391 18 18.5304 18 18C18 17.4696 17.7893 16.9609 17.4142 16.5858C17.0391 16.2107 16.5304 16 16 16ZM0 0V2H2L5.6 9.59L4.24 12.04C4.09 12.32 4 12.65 4 13C4 13.5304 4.21071 14.0391 4.58579 14.4142C4.96086 14.7893 5.46957 15 6 15H18V13H6.42C6.3537 13 6.29011 12.9737 6.24322 12.9268C6.19634 12.8799 6.17 12.8163 6.17 12.75C6.17 12.7 6.18 12.66 6.2 12.63L7.1 11H14.55C15.3 11 15.96 10.58 16.3 9.97L19.88 3.5C19.95 3.34 20 3.17 20 3C20 2.73478 19.8946 2.48043 19.7071 2.29289C19.5196 2.10536 19.2652 2 19 2H4.21L3.27 0M6 16C4.89 16 4 16.89 4 18C4 18.5304 4.21071 19.0391 4.58579 19.4142C4.96086 19.7893 5.46957 20 6 20C6.53043 20 7.03914 19.7893 7.41421 19.4142C7.78929 19.0391 8 18.5304 8 18C8 17.4696 7.78929 16.9609 7.41421 16.5858C7.03914 16.2107 6.53043 16 6 16Z" fill="black"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}