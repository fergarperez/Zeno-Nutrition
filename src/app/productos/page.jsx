import Producto from "@/components/Product";
import { getProducts } from "@/data/data"

export default async function Productos() {
  const productos = await getProducts();

  return (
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
  )
}