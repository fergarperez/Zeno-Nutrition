import { useCart } from "@/hooks/useCart"
import Button from "./Button";
import Image from "next/image"
import XIcon from "@/assets/icons/x.svg"
import { useRef } from "react";
import CartProduct from "./CartProduct";

export default function Cart() {
  const { cart, addToCart, clearCart } = useCart();
  const cartRef = useRef();
  const total = cart.reduce((sum, prod) => sum + +(prod.precio * prod.cantidad), 0);

  function handleClick() {
    if(cartRef.current.classList.value.includes("active")) {
      cartRef.current.classList.remove("animate-slideRight")
      cartRef.current.classList.add("animate-slideOutRight")
    }

    setTimeout(() => {
      cartRef.current.classList.remove("animate-slideOutRight")
      cartRef.current.classList.add("animate-slideRight")
      cartRef.current.classList.remove("active")
    }, 1000)
  }

  return (
    <section className="fixed bg-white w-full z-20 top-0 right-0 
    animate-slideRight hidden p-4 h-screen overflow-y-auto min-[450px]:max-w-96"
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
          <Button text={"Novedades"} href={"productos"}/>
        </div>
        }
        </ul>
      </section>
      {
        cart?.length !== 0 &&
        <section>
          <hr className="bg-black mt-3"/>
          <p className="text-2xl mt-3 text-end font-[500] ">Total: {total + "€"}</p>
        </section>
      }
      <div className="flex justify-between items-center gap-3">
        <button className="w-full rounded-3xl bg-black mt-7
        bg-opacity-70 text-white py-3 font-bold text-[18px]"
        onClick={() => clearCart()}>Vaciar Carrito</button>

      {
        cart?.length !== 0 &&
        <a href="/carrito"
        className="w-full rounded-3xl bg-black mt-7
        bg-opacity-70 text-white py-3 font-bold text-[18px] text-center">
          Finalizar compra
        </a>
      }
      </div>
    </section>
  )
}