"use client"
import Button from "@/components/Button";
import { getProducts } from "@/data/data";
import Image from "next/image";

export default function Page({params}) {
  let id = params.id;
  // TODO: 
  // Sería con el id hacer un fetch a la base de datos para recuperar el producto y mostrarlo aqui
  let producto = getProducts()[0];
  producto.price = producto.price + "€";

  return (
    <main className="p-3 mt-5">
      <h1 className="text-5xl font-semibold">{producto.title}</h1>
      <p className="text-[#F83625] text-lg font-bold mt-3">{producto.category}</p>
      <Image
      className="bg-gray w-full h-[542px]"
      src={producto.image}
      width={300}
      height={300}
      alt={producto.title}/>
      <p className="text-2xl opacity-70 mt-8">{producto.price}</p>
      {/* TODO: Aqui deberia hacer un map de todos los sabores
      en forma de boton y que tengan un onClick que hará que se muestren selectos */} 
      <div className="flex justify-between items-center mt-3">
        <div className="w-full flex justify-between items-center mr-8 bg-[#D9D9D9] p-3   rounded-xl">
          {/* TODO:  En las imagenes poner los iconos de sumar y restar
          e implementar que cambie la cantidad y que si es 1
          el menos este deshabilitado */} 
          { /* <Image /> */}
          <p className="text-2xl">1</p>
          { /* <Image /> */}
        </div>
        {/* FIXME: Este boton era solo para el ejemplo, no puede ser así */} 
        <button className="text-white py-3 bg-opacity-70 bg-black rounded-lg
        w-full text-xl font-semibold">
          Add to cart
        </button>
      </div>
    </main>
  )
}