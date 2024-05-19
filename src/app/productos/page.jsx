import ProductV2 from "@/components/ProductV2";
import ProductosHeader from "@/components/ProductosHeader";
import { getProducts } from "@/data/data"

export default async function Productos() {
  const productos = await getProducts();
  return (
      <main>
        <ProductosHeader productos={productos}/>
        <section className="grid place-items-center productos gap-3
        min-[450px]:max-w-[1100px] min-[450px]:mx-auto">
          {
            productos.map(prod => {
              return (
                  <ProductV2
                  key={prod.id}
                  product={prod}/>
              )
            })
          }
        </section>
      </main>
  )
}