import NavIcon from "@/assets/icons/NavIcon";
import NavIconReverse from "@/assets/icons/NavIconReverse";
import { useRef } from "react";

export default function MenuItem({link}) {
  const nav = useRef(); const subNav = useRef();
  let newLink = link;
  if(newLink.includes(" ")) newLink = newLink.replaceAll(" ", "-");

  function handleClick() {
    subNav.current.classList.toggle("active");
    nav.current.firstElementChild.children[1].classList.toggle("hide")
    nav.current.firstElementChild.lastElementChild.classList.toggle("active")
  }

  return (
    <li onClick={handleClick}
        ref={nav} 
        className="flex w-full flex-col items-center h-full cursor-pointer mt-3">
      <div className="flex justify-between items-center text-[18px] min-[480px]:text-2xl w-full
      border-b-2 border-[#8C8C87]">
        <a className="h-full" href={`/productos/${newLink.toLowerCase()}`}>{link}</a>
        <NavIcon />
        <NavIconReverse />
      </div>
      <section ref={subNav} 
      className="mt-3 nav-item hidden w-full h-full text-[18px] min-[480px]:text-2xl flex-start">
        <ul className="w-full flex flex-col justify-start">
          {/* Va a ver que hacer un MenuSubItem para que cada uno tengo sus enlaces */}
          <li>Hola</li>
          <li>Adios</li>
          <li>Buenas tardes</li>
        </ul>
      </section>
    </li>
  )
}