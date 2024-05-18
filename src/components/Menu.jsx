import Button from "./Button";
import MenuItem from "./MenuItem";
import Image from "next/image"
import XIcon from "@/assets/icons/x.svg"
import { useRef } from "react";

export default function Menu() {
  const menuRef = useRef();

  function handleClick() {
    if(menuRef.current.classList.value.includes("active")) {
      menuRef.current.classList.remove("animate-slideLeft")
      menuRef.current.classList.add("animate-slideOutLeft")
    }

    setTimeout(() => {
      menuRef.current.classList.remove("animate-slideOutLeft")
      menuRef.current.classList.add("animate-slideLeft")
      menuRef.current.classList.remove("active")
    }, 1000)
  }


  return (
    <section className="fixed bg-white w-full z-20 top-0 left-0 
    animate-slideLeft hidden p-4 h-screen sm:max-w-96"
    ref={menuRef}>
      <div className="flex justify-between items-center">
       <h2 className="text-3xl font-bold">MENU</h2>
       <Image src={XIcon} width={24} height={24} alt="X Icon"
       onClick={handleClick} className="cursor-pointer"/>
      </div>
      <ul className="mt-5 flex flex-col gap-1">
        <MenuItem link="Nuevos Productos" />
        <MenuItem link="Productos mas Top"/>
        <MenuItem link="Comprar por Categoria"/>
        {/* <MenuItem link="Ofertas Especiales"/> 
        Commenting this because I may not have time to implement this*/}
      </ul>
      <Button text="Ver todos" href="productos"/>
    </section>
  )
}