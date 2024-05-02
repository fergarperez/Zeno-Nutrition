import Producto from "@/components/Product";
import ProductosHeader from "@/components/ProductosHeader";
import { getProducts } from "@/data/data"

export default async function Productos() {
  const productos = await getProducts();
  return (
      <main>
        <ProductosHeader productos={productos}/>
        <section className="flex flex-col justify-between items-center">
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