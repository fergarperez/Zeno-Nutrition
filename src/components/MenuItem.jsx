import NavIcon from "@/assets/icons/NavIcon";
import NavIconReverse from "@/assets/icons/NavIconReverse";
import { getCategories } from "@/data/data";
import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function MenuItem({link}) {
  const nav = useRef(); const subNav = useRef();
  const [productos, setProductos] = useState([]);

  useEffect(() => {
      async function fetchData() {
        const res = await getCategories();
        setProductos(res)
      }
      
      fetchData()
    }, [])

  return (
    link === "Comprar por Categoria" ?
    <Accordion type="single" collapsible
        ref={nav} key={link}
        className="flex w-full flex-col items-center h-full cursor-pointer mt-3">
      <AccordionItem value="item-1" className="w-full">
        <AccordionTrigger className="flex justify-between items-center text-[18px] min-[480px]:text-xl w-full
        border-b-2 border-[#8C8C87] hover:no-underline p-0 font-normal">
          <p className="h-full">{link}</p>
        </AccordionTrigger>
        <AccordionContent ref={subNav} 
        className="mt-3 nav-item w-full h-full text-[18px] min-[480px]:text-xl flex-start">

          <ul className="w-full flex flex-col justify-start text-lg">
            {
              productos.length !== 0 && productos.map((productos) => {

                const uniqueID = () => {
                  return '_' + Math.random().toString(36).substring(2, 9);
                };
                
                const id = uniqueID();

                const categoria = productos.categoria.replace(" ","-").split("").map(char => {
                  if(char.match(/á/)) return "a"
                  if(char.match(/é/)) return "e"
                  if(char.match(/ó/)) return "o"
                  if(char.match(/ú/)) return "u"
                  if(char.match(/í/)) return "i"

                  return char
                }).join("");

                return (
                  <li key={id}>
                    <a href={`/productos/${categoria.toLowerCase()}`}>{productos.categoria}</a>
                  </li>
                )
              })
            }
          </ul>
        </AccordionContent>
      </AccordionItem>
    </ Accordion> : 


    <a href={`/productos/${link.replaceAll(" ","-")}`} className="flex w-full flex-col items-center h-full cursor-pointer mt-3">
      <div className="flex justify-between items-center text-[18px] min-[480px]:text-xl w-full
      border-b-2 border-[#8C8C87]">
        <p className="h-full">{link}</p>
      </div>
    </a>
  )
}