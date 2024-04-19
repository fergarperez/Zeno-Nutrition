import { useCart } from "@/hooks/useCart"
import Button from "./Button";
import Image from "next/image"
import XIcon from "@/assets/icons/x.svg"
import { useRef } from "react";
import CartProduct from "./CartProduct";

export default function Cart() {
  const { cart, addToCart, clearCart } = useCart();
  const cartRef = useRef();

  function handleClick() {
    if(cartRef.current.classList.value.includes("active")) {
      cartRef.current.classList.remove("active")
    }
  }

  return (
    <section className="fixed bg-white w-full z-20 top-0 right-0 
    animate-slideRight hidden p-4 h-screen overflow-y-auto sm:max-w-96"
    ref={cartRef}>
      <div className="flex justify-between items-center">
       <h2 className="text-3xl font-bold">CESTA</h2>
       <Image src={XIcon} width={24} height={24} alt="X Icon"
       onClick={handleClick} className="cursor-pointer"/>
      </div>
      <section className="mt-5 flex flex-col gap-1">
        <ul>
        {
        cart?.length !== 0 ?
        cart.map(producto => {
          return (
            <li key={producto.id}>
              <CartProduct 
              key={producto.id}
              product={producto}/>
            </li>
          )
        }) :
        <div>
          <p className="text-xl">Tu cesta está vacía</p>
          <p className="text-xl mt-6">Ve a ver nuestros productos más recientes</p>
          <Button text={"Novedades"} />
        </div>
        }
        </ul>
      </section>
      <div className="flex justify-between items-center gap-3">
        <Button text="Ir al carrito" href="productos"/>
        <button className="w-full rounded-3xl bg-black mt-7
        bg-opacity-70 text-white py-3 font-bold text-[18px]"
        onClick={() => clearCart()}>Vaciar Carrito</button>
      </div>
    </section>
  )
}