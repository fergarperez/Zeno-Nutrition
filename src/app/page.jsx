"use client"
import Carroussel from "@/components/Carroussel";
import Producto from "@/components/Product";
import { getProducts } from "@/data/data";

export default function Home() {
  // Esto es para el ejemplo, cuando tengamos la base de datos
  // aqui cogeríamos los productos mas populares
  const mostPopularProducts = getProducts();

  return (
    <main>
      <Carroussel />
      <section className="mt-5">
        <h2 className="text-2xl font-bold p-3">Most popular</h2>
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
