import Carroussel from "@/components/Carroussel";
import MostPopularProducts from "@/components/MostPopularProducts";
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
      <Link href={"/productos/promociones"}
      className="block w-full bg-black text-white
      text-sm py-3 text-center font-semibold tracking-wide
      transition hover:bg-neutral-800 sm:text-lg">Hasta <span className="text-[#FFFF00]">50 % </span> 
      de descuento en estos productos
      </Link>

      <Carroussel productosBanner={productosBanner}/>

      <section className="mt-8 max-w-[1100px] mx-auto px-2">
        <div className="flex items-end justify-between p-3">
          <h2 className="text-2xl font-bold">Los más populares</h2>
          <Link href="/productos" className="text-sm font-semibold text-blue-700 hover:underline">
            Ver todos →
          </Link>
        </div>
        <MostPopularProducts mostPopularProducts={mostPopularProducts}/>
      </section>  
    </main>
  );
}
