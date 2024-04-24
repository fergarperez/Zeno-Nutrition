"use client"
import BuyProduct from "@/components/BuyProduct";
import Button from "@/components/Button";
import { useCart } from "@/hooks/useCart";
import { createOrder } from "@/data/actions";


export default function Carrito() {
  const { cart, addToCart, clearCart } = useCart();
  const total = cart.reduce((sum, prod) => sum + +(prod.precio * prod.cantidad), 0);

  return (
    <section className="w-full p-4">
      <h1 className="text-3xl font-semibold">Compra</h1>
      <section className="">
        {
          cart.map(prod => {
            return <BuyProduct key={prod.id} product={prod}/>
          })
        }
      </section>
      <section>
          <hr className="bg-black mt-3"/>
          <p className="text-[18px] mt-3 font-[500] ">Total: {total + "€"}</p>
      </section>
      <h2 className="text-2xl font-semibold mt-7">Sus Datos</h2>
      <form action={createOrder} 
      className="flex flex-col justify-center items-center gap-6 mt-7">
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Nombre: </p>
          <input type="text" required name="nombre"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Email: </p>
          <input type="email" required name="email"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Ciudad: </p>
          <input type="text" required name="ciudad"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Dirección: </p>
          <input type="text" required name="direccion"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"/>
        </div>
        <input type="text" defaultValue={JSON.stringify(cart)} required name="carrito"
        className="hidden"/>
        <input type="submit" value="Comprar" 
        className="mt-3 block bg-blue-600 text-white font-semibold text-xl
        p-3 rounded-full text-center w-full"/>
      </form>
    </section>
  )
}