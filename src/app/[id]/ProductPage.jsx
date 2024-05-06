"use client"
import Image from "next/image"
import DeleteIcon from "@/assets/icons/minus.svg"
import AddIcon from "@/assets/icons/plus.svg"
import { useCart } from "@/hooks/useCart";

export default function ProductPage({producto}) {
  const { addToCart } = useCart();

  return (
    <main className="p-3 mt-5 min-[450px]:max-w-[900px] min-[450px]:mx-auto
    min-[450px]:grid min-[450px]:grid-cols-2 min-[450px]:gap-6">
      <div>
        <h1 className="text-3xl font-semibold min-[450px]:text-4xl">{producto?.nombre}</h1>
        <p className="text-[#F83625] text-lg font-bold mt-3 min-[450px]:text-2xl">{producto?.categoria}</p>
        <Image
        className="object-contain bg-gray w-full mt-4 "
        src={producto?.imagen?.src}
        width={500}
        height={500}
        alt={producto?.nombre}/>
      </div>
      <div className="min-[450px]:mt-14">
        <p className="text-2xl opacity-70 mt-8 ">{`Precio: ${producto?.precio}€`}</p>
        {/* TODO: Aqui deberia hacer un map de todos los sabores
        en forma de boton y que tengan un onClick que hará que se muestren selectos */} 
        <div className="flex justify-between items-center mt-3 min-[450px]:justify-evenly
        min-[650px]:flex-row min-[450px]:flex-col min-[450px]:gap-6">
          <div className="w-full flex justify-between items-center mr-8 min-[450px]:mr-0 bg-[#D9D9D9] p-3 rounded-xl">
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
        <div>
          <p className="text-3xl font-semibold mt-7">Descripción</p>
          <p className="mt-3">{producto?.descripcion}</p>
        </div>
      </div>
    </main>
  )
}