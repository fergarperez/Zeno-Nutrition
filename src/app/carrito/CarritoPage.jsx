"use client"
import BuyProduct from "@/components/BuyProduct";
import { useCart } from "@/hooks/useCart";
import { createOrder } from "@/data/actions";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import RouterBack from "@/components/RouterBack";


export default function CarritoPage({user}) {
  const router = useRouter();
  const {data: session, status} = useSession();
  const { cart, addToCart, clearCart } = useCart();

  const total = cart.reduce((sum, prod) => sum + +(prod.precio * prod.cantidad), 0);
  let newTotal = null;

  if(status === "authenticated") {
    newTotal = total * 0.95;
    newTotal = newTotal.toFixed(2);
    newTotal = +newTotal;
  }


  return (
    <section className="w-full p-4 min-[450px]:max-w-[900px] min-[450px]:mx-auto">
      <RouterBack />
      <h1 className="text-3xl font-semibold min-[450px]:mt-12
      min-[450px]:text-4xl">Compra</h1>
      <section className="">
        {
          cart.map(prod => {
            return <BuyProduct key={prod.id} product={prod}/>
          })
        }
      </section>
      <section>
          <hr className="bg-black mt-3 "/>
          <div className="text-[18px] mt-3 font-[500] flex
          min-[450px]:text-xl">Total: {
            newTotal ?
            <p><span className="line-through opacity-70 m-1">{total + "€"}</span> 
            {newTotal + "€"} <span className="text-red-500 m-1">5% de Descuento</span></p> : 
            total + "€"
          }
          </div>
          {
            status !== "authenticated" &&
            <p className="text-lg mt-3 font-semibold">
              Puedes iniciar sesión para conseguir un 5% de descuento en tu compra
            </p>
          }
      </section>
      <h2 className="text-2xl font-semibold mt-7">Sus Datos</h2>
      <form action={createOrder} 
      className="flex flex-col justify-center items-center gap-6 mt-7">
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Nombre: </p>
          <input type="text" required name="nombre"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={user && user.name}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Email: </p>
          <input type="email" required name="email"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={user && user.email}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Ciudad: </p>
          <input type="text" required name="ciudad"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={user && user.ciudad}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Dirección: </p>
          <input type="text" required name="direccion"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={user && user["dirección"]}/>
        </div>
        <input type="text" defaultValue={JSON.stringify(cart)} required name="carrito"
        className="hidden"/>
        <input type="text" defaultValue={status === "authenticated" ? newTotal : total} required name="total"
        className="hidden"/>
        <input type="submit" value="Comprar" 
        className="mt-3 block bg-blue-600 text-white font-semibold text-xl
        p-3 rounded-full text-center w-full"/>
      </form>
    </section>
  )
}