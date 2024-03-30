"use client"

import Image from "next/image"
import ArrowRight from "@/assets/icons/arrowRightIcon.svg";
import ArrowLeft from "@/assets/icons/arrowLeftIcon.svg";
import { getProducts } from "@/data/data";
import { useRef, useState } from "react";

export default function Carroussel() {
  const products = getProducts();
  const [carrousselItem, setCarrousselItem] = useState(products[0]);
  const carroussel = useRef();

  function handleLeftClick() {
    const currentIndex = products.indexOf(products.find(prod => {
      return prod.id === carrousselItem.id
    }));

    if(currentIndex !== -1 && currentIndex > 0) {
      setCarrousselItem(products[currentIndex - 1]);
      carroussel.current.firstElementChild.nextElementSibling.disabled = false;
      carroussel.current.firstElementChild.nextElementSibling.style.opacity = "1";
      carroussel.current.lastElementChild.style.opacity = "1";
    } else {
      carroussel.current.firstElementChild.nextElementSibling.disabled = true;
      carroussel.current.firstElementChild.nextElementSibling.style.opacity = "0.6";
    }
  }

  function handleRightClick() {
    const currentIndex = products.indexOf(products.find(prod => {
      return prod.id === carrousselItem.id
    }));
    
    if(currentIndex !== -1 && currentIndex < products.length - 1) {
      setCarrousselItem(products[currentIndex + 1]);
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
    className="relative m-3">
      <h1 className="font-bold text-3xl">Top Ventas</h1>
      <Image className="absolute z-10 top-[50%] translate-y-[-50%] "
      src={ArrowLeft} alt="Arrow Left Icon" onClick={handleLeftClick}/>
      <Image className="w-full h-[535px] -z-10 mt-5"
      src={carrousselItem.image} width={300} height={300} alt={carrousselItem.title}/>
      <Image className="absolute right-0 z-10 top-[50%] translate-y-[-50%]"
      src={ArrowRight} alt="Arrow Right Icon" onClick={handleRightClick}/>
    </section>
  )
}