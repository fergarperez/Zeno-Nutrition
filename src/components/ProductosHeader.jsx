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
      <section className="p-8 py-12 bg-gradient-to-r from-[#A0BBF2]/50 to-[#8C8C87]/20 w-full">
        <div className="flex flex-col justify-between gap-2 min-[450px]:max-w-[900px]
        min-[450px]:mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight">{newPath}</h1>
          <p>Mira nuestros productos</p>
          <p className="opacity-70">{`${productos.length} Productos`}</p>
        </div>
      </section>
      <section className="m-3 flex justify-between items-center
      min-[450px]:mx-auto min-[450px]:max-w-[900px]">
        {/* <Button text="Filtros"/> */}
      </section>
    </section>
  )
}