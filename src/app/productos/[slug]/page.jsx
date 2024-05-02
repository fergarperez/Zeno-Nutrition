import ProductosHeader from "@/components/ProductosHeader";
import { getProducts } from "@/data/data";
import Producto from "@/components/Product";
import { useSession } from "next-auth/react";

export default async function Page({params}) {
  const productos = await getProducts();
  return (
    <main>
      <ProductosHeader productos={productos} />
      <section className="flex flex-col justify-between items-center max-w-full">
          {
            productos.map(prod => {
              return (
                  <Producto
                  key={prod.id}
                  product={prod}/>
              )
            })
          }
        </section>
    </main>
  )
}