import Button from "./Button";
import MenuItem from "./MenuItem";

export default function Menu() {
  return (
    <section className="animate-slideLeft hidden m-4 h-screen">
      <h2 className="text-3xl font-bold">MENU</h2>
      <section className="mt-5 flex flex-col gap-1">
        <MenuItem link="Nuevos Productos"/>
        <MenuItem link="Productos mas Top"/>
        <MenuItem link="Comprar por Categoria"/>
        <MenuItem link="Ofertas Especiales"/>
      </section>
      <Button text="Ver todos" href="productos"/>
    </section>
  )
}