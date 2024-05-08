import NavIcon from "@/assets/icons/NavIcon";
import NavIconReverse from "@/assets/icons/NavIconReverse";
import { getCategories, getProducts } from "@/data/data";
import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

export default function MenuItem({link}) {
  const nav = useRef(); const subNav = useRef();
  const [productos, setProductos] = useState([]);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  let menuFilter = searchParams.get("menuFilter");
    menuFilter = menuFilter ? menuFilter : "";

  useEffect(() => {
    async function fetchData() {
      if(menuFilter === "Nuevos Productos") {
        const res = await getProducts();
        setProductos(res)
      } else if (menuFilter === "Productos mas Top") {
        const res = await getProducts();
        setProductos(res)
      } else if (menuFilter === "Comprar por Categoria") {
        const res = await getCategories();
        setProductos(res)
      } else if (menuFilter === "Ofertas Especiales") {
        const res = await getProducts();
        setProductos(res)
      }
    }
    fetchData()
  }, [menuFilter])

  //FIXME: fix this animation with framer motion
  function handleClick(e) {
    const params = new URLSearchParams(searchParams);
    const elem = e.target;

    Array.from(nav.current.parentElement.children).forEach(li => {
      //Miramos en el menu que elemento está activo y lo quitamos
      li.lastElementChild.classList.remove("active");

    });

    const data = elem.textContent;
      if(data) {
        params.set("menuFilter", data);
      } else {
        params.delete("menuFilter");
      }

      router.replace(`${pathname}?${params.toString()}`)
    
    subNav.current.classList.toggle("active");

  }

  // FIXME: Fix this, this should be an <a> tag 
  return (
    <li onClick={handleClick}
        ref={nav} key={link}
        className="flex w-full flex-col items-center h-full cursor-pointer mt-3">
      <div className="flex justify-between items-center text-[18px] min-[480px]:text-xl w-full
      border-b-2 border-[#8C8C87]">
        <p className="h-full">{link}</p>
        <NavIcon />
        <NavIconReverse />
      </div>
      <section ref={subNav} 
      className="mt-3 nav-item hidden w-full h-full text-[18px] min-[480px]:text-xl flex-start">
        <ul className="w-full flex flex-col justify-start">
          {/* Va a ver que hacer un MenuSubItem para que cada uno tengo sus enlaces */}
          {
            productos.length !== 0 && menuFilter !== "Comprar por Categoria" ? productos.map(prod => {
              
              return (
                <li key={prod.id}>
                  <a href={`/${prod.id}`}>{prod.nombre}</a>
                </li>
              )
            }) : productos.map((productos) => {

              const uniqueID = () => {
                return '_' + Math.random().toString(36).substr(2, 9);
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
      </section>
    </li>
  )
}