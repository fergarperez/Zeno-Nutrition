"use client"

import Image from "next/image"
import ArrowRight from "@/assets/icons/arrowRightIcon.svg";
import ArrowLeft from "@/assets/icons/arrowLeftIcon.svg";
import { useRef, useState } from "react";

export default function Carroussel({productosBanner}) {
  
  const [carrousselItem, setCarrousselItem] = useState(productosBanner[0]);
  const carroussel = useRef();

  function handleLeftClick() {
    const currentIndex = productosBanner.indexOf(productosBanner.find(prod => {
      return prod.id === carrousselItem.id
    }));

    if(currentIndex !== -1 && currentIndex > 0) {
      setCarrousselItem(productosBanner[currentIndex - 1]);
      carroussel.current.firstElementChild.nextElementSibling.disabled = false;
      carroussel.current.firstElementChild.nextElementSibling.style.opacity = "1";
      carroussel.current.lastElementChild.style.opacity = "1";
    } else {
      carroussel.current.firstElementChild.nextElementSibling.disabled = true;
      carroussel.current.firstElementChild.nextElementSibling.style.opacity = "0.6";
    }
  }

  function handleRightClick() {
    const currentIndex = productosBanner.indexOf(productosBanner.find(prod => {
      return prod.id === carrousselItem.id
    }));
    
    if(currentIndex !== -1 && currentIndex < productosBanner.length - 1) {
      setCarrousselItem(productosBanner[currentIndex + 1]);
      carroussel.current.lastElementChild.disabled = false;
      carroussel.current.lastElementChild.style.opacity = "1";
      carroussel.current.firstElementChild.nextElementSibling.style.opacity = "1";
    } else {
      carroussel.current.lastElementChild.disabled = true;
      carroussel.current.lastElementChild.style.opacity = "0.6";
    }
  }

  return (
    <section ref={carroussel}
    className="relative w-full">
      <h2 className="text-2xl font-bold p-3 absolute drop-shadow-sm">Nuestras Novedades</h2>
      <Image className="absolute z-10 top-[50%] translate-y-[-50%] h-full"
      src={ArrowLeft} alt="Arrow Left Icon" onClick={handleLeftClick}/>
      <Image className="w-full -z-10 min-[450px]:max-h-96 min-[600px]:max-h-[470px] 
      min-[450px]:object-cover"
      src={carrousselItem.image} width={300} height={300} alt={carrousselItem.title}/>
      <Image className="absolute right-0 z-10 top-[50%] translate-y-[-50%] h-full"
      src={ArrowRight} alt="Arrow Right Icon" onClick={handleRightClick}/>
    </section>
  )
}