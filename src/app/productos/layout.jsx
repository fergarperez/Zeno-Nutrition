import Button from "@/components/Button"
import { getProducts } from "@/data/data";

export default function Layout({children}) {
  const productos = getProducts();
  
  return (
    <main>
      <section className="p-8 py-12 bg-[#8C8C87] bg-opacity-30 w-full
      flex flex-col justify-between gap-2">
        <h1 className="text-3xl font-bold">Productos</h1>
        <p>Mira nuestros productos</p>
        <p className="opacity-70">{`${productos.length} Productos`}</p>
      </section>
      <section className="m-3 flex justify-between items-center">
        <Button text="Filtros"/>
      </section>
      {children}
    </main>
  )
}