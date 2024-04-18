"use client"
import Image from "next/image"
import DeleteIcon from "@/assets/icons/minus.svg"
import AddIcon from "@/assets/icons/plus.svg"
import { useCart } from "@/hooks/useCart";

export default function ProductPage({producto}) {
  const newCategory = producto.category.split("").map((char, index) => {
    if(index === 0) return char.toUpperCase();
    return char;
  }).join("");

  const { addToCart } = useCart();

  return (
    <main className="p-3 mt-5">
      <h1 className="text-3xl font-semibold">{producto.title}</h1>
      <p className="text-[#F83625] text-lg font-bold mt-3">{newCategory}</p>
      <Image
      className="object-contain bg-gray w-full h-[442px]"
      src={producto.image}
      width={300}
      height={300}
      alt={producto.title}/>
      <p className="text-2xl opacity-70 mt-8">{`${producto.price}€`}</p>
      {/* TODO: Aqui deberia hacer un map de todos los sabores
      en forma de boton y que tengan un onClick que hará que se muestren selectos */} 
      <div className="flex justify-between items-center mt-3">
        <div className="w-full flex justify-between items-center mr-8 bg-[#D9D9D9] p-3   rounded-xl">
          <Image src={DeleteIcon} alt="Substract Icon" width={24} height={24}/>
          <p className="text-2xl">1</p>
          <Image src={AddIcon} alt="Substract Icon" width={24} height={24}/>
        </div>
        {/* FIXME: Este boton era solo para el ejemplo, no puede ser así */} 
        <button className="text-white py-3 bg-opacity-70 bg-black rounded-lg
        w-full text-xl font-semibold"
        onClick={() => addToCart(producto)}>
          Add to cart
        </button>
      </div>
    </main>
  )
}