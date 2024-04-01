import Producto from "@/components/Product";
import { getProducts } from "@/data/data"

export default function Productos() {
  const productos = getProducts();

  return (
      <section className="flex flex-col justify-between items-center">
        {
          productos.map(prod => {
            return (
                <Producto
                key={prod.id}
                id={prod.id}
                title={prod.title}
                price={prod.price}
                category={prod.category}
                image={prod.image} />
            )
          })
        }
      </section>
  )
}