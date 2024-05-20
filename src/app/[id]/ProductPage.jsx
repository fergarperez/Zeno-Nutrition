"use client"
import Image from "next/image"
import DeleteIcon from "@/assets/icons/minus.svg"
import AddIcon from "@/assets/icons/plus.svg"
import { useCart } from "@/hooks/useCart";
import { useState } from "react";
import { useConfirm } from "@/hooks/useConfirm";
import RouterBack from "@/components/RouterBack";

export default function ProductPage({producto}) {
  const { addManyToCart } = useCart();
  const { setIsVisible } = useConfirm();
  const [cantidad, setCantidad] = useState(1);

  function handleAdd(e) {
    e.preventDefault();
    setCantidad(cantidad + 1)
  }

  function handleMinus(e) {
    e.preventDefault();
    if(cantidad === 1) return;

    setCantidad(cantidad - 1)
  }

  return (
    <main className="min-[450px]:max-w-[900px] min-[450px]:mx-auto">
      <RouterBack />
      <section className="p-3 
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
              <Image src={DeleteIcon} onClick={handleMinus} alt="Substract Icon" width={24} height={24}/>
              <p className="text-2xl">{cantidad}</p>
              <Image src={AddIcon} onClick={handleAdd} alt="Substract Icon" width={24} height={24}/>
            </div>
            {/* FIXME: Este boton era solo para el ejemplo, no puede ser así */} 
            <button className="w-full flex justify-around items-center gap-1 text-xl
            bg-[#A0BBF2] p-3 rounded-md font-bold hover:opacity-80"
            onClick={() => {
                addManyToCart({...producto, cantidad});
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
          <div>
            <p className="text-3xl font-semibold mt-7">Descripción</p>
            <p className="mt-3">{producto?.descripcion}</p>
          </div>
        </div>
      </section>
      
    </main>
  )
}