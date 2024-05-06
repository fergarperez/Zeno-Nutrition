import ProductosHeader from "@/components/ProductosHeader";
import { getProducts } from "@/data/data";
import Producto from "@/components/Product";
import { useSession } from "next-auth/react";

export default async function Page({params}) {
  const productos = await getProducts();

  return (
    <main >
      <ProductosHeader productos={productos} />
      <section className="flex flex-col justify-between items-center max-w-full
      min-[450px]:grid min-[450px]:items-center min-[450px]:justify-items-center  
      min-[450px]:text-sm min-[450px]:gap-6 productos
      min-[450px]:max-w-[900px] min-[450px]:mx-auto">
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