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
      {/*
      <Link href={"/productos/promociones"}
      className="block w-full bg-black text-white
      text-base py-3 text-center font-semibold
      sm:text-xl ">Hasta <span className="text-[#FFFF00]">50 % </span> 
      de descuento en estos productos
      </Link>

      This is not implemented*/}

      <Carroussel productosBanner={productosBanner}/>

      <section className="mt-5">
        <h2 className="text-2xl font-semibold p-3">Most Popular</h2>
        <MostPopularProducts mostPopularProducts={mostPopularProducts}/>
      </section>  
    </main>
  );
}
