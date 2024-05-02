import Carroussel from "@/components/Carroussel";
import Producto from "@/components/Product";
import { getProducts, getProductsBanner, insertUser } from "@/data/data";
import { getServerSession } from "next-auth";
import Link from "next/link"

export default async function Home() {
  // Esto es para el ejemplo, cuando tengamos la base de datos
  // aqui cogeríamos los productos mas populares
  const session = await getServerSession()
  if(session) {
    await insertUser(session.user)
  }
  const mostPopularProducts = await getProducts();
  const productosBanner = await getProductsBanner();


  return (
    <main>
      <Link href={"productos/promociones"}
      className="block w-full bg-black text-white
      text-base py-3 text-center font-semibold
      sm:text-xl ">Hasta <span className="text-[#FFFF00]">50 % </span> 
      de descuento en estos productos
      </Link>

      <Carroussel productosBanner={productosBanner}/>

      <section className="mt-5">
        <h2 className="text-2xl font-semibold p-3">Most Popular</h2>
        <section className="flex overflow-x-auto w-full snap-mandatory snap-x
        min-[450px]:grid min-[450px]:items-center min-[450px]:justify-items-center  
        min-[450px]:overflow-hidden min-[450px]:text-sm
        min-[450px]:gap-6 productos">
          {mostPopularProducts.slice(0,5).map(prod => {
            return <Producto
            key={prod.id}
            product={prod} />
          })}
        </section>
      </section>  
    </main>
  );
}
