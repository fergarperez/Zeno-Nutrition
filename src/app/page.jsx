import Carroussel from "@/components/Carroussel";
import Producto from "@/components/Product";
import { getProductsBanner, getProductsExample } from "@/data/data";
import Link from "next/link"

export default async function Home() {
  // Esto es para el ejemplo, cuando tengamos la base de datos
  // aqui cogeríamos los productos mas populares
  const mostPopularProducts = await getProductsExample();
  const productosBanner = await getProductsBanner()

  return (
    <main>
      <Link href={"productos/promociones"}
      className="block w-full bg-black text-white
      text-base py-3 text-center font-semibold">Hasta <span className="text-[#FFFF00]">50 % </span> 
      de descuento en estos productos</Link>
      <Carroussel productosBanner={productosBanner}/>
      <section className="mt-5">
        <h2 className="text-2xl font-semibold p-3">Most Popular</h2>
        <section className="flex overflow-x-auto w-full">
          {mostPopularProducts.map(prod => {
            return <Producto
            key={prod.id}
            id={prod.id}
            title={prod.title}
            price={prod.price}
            category={prod.category}
            image={prod.image} />
          })}
        </section>
      </section>  
    </main>
  );
}
