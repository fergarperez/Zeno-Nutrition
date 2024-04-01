import Button from "./Button";
import MenuItem from "./MenuItem";
import { Zeyada } from 'next/font/google';

const zeyada = Zeyada({subsets: ['latin'], weight: '400'})

export default function Menu() {

  return (
    // TODO: Fixme, height is wrong
    <section className="fixed bg-white w-full z-20 top-0 left-0 animate-slideLeft hidden p-4 h-screen">
      <div className="flex justify-between items-center">
       <h2 className="text-3xl font-bold">MENU</h2>
       <a href="/" className={`${zeyada.className} text-3xl pt-3`}>Zeno Nutrition</a>
      </div>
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