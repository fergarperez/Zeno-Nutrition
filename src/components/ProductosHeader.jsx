"use client"
import { usePathname } from "next/navigation"
import Button from "./Button"

export default function ProductosHeader({productos}) {
  const path = usePathname();
  let newPath = path.split("/")[path.split("/").length - 1].split("").map((char, i) => {
    return i === 0 ? char.toUpperCase() : char; 
  }).join("");
  if(newPath.includes("-")) {
    newPath = newPath.replaceAll("-", " ");
  }

  return (
    <section>
      <section className="p-8 py-12 bg-[#8C8C87] bg-opacity-30 w-full
      flex flex-col justify-between gap-2">
        <h1 className="text-3xl font-bold">{newPath}</h1>
        <p>Mira nuestros productos</p>
        <p className="opacity-70">{`${productos.length} Productos`}</p>
      </section>
      <section className="m-3 flex justify-between items-center">
        <Button text="Filtros"/>
      </section>
    </section>
  )
}