import { useCart } from "@/hooks/useCart";
import { useConfirm } from "@/hooks/useConfirm";
import Image from "next/image"
import { useState } from "react";


export default function SearchProduct({product, setIsVisible}) {
  const { addToCart } = useCart();;

  return (
    <section
    className="p-3 w-full">
      <div className="flex justify-between items-center gap-5 self-start">
        <Image
        className="object-contain w-24 h-24 min-[450px]:w-40 min-[450px]:h-40"
        src={product.imagen.src}
        width={100}
        height={100}
        alt={product.nombre}/>
        
        <div className="flex flex-col justify-center items-start w-full">
          <div className="self-start text-sm sm:text-lg">
            <p className="font-bold">{product.nombre}</p>
            <p className="text-black opacity-60 font-bold">{product.categoria}</p>
          </div>
          <button className="btn btn-neutral cursor-pointer w-full"
          onClick={
            () => {
              addToCart(product);
              setIsVisible(true);
              setTimeout(() => setIsVisible(false), 3000)
            }
          }>
            Añadir
          </button>
        </div>
      </div>
      
    </ section>
  )
}