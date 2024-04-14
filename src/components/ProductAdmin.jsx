"use client"
import Image from "next/image"

export default function ProductAdmin({ title, price, category, image }) {

  const newImage = image[0];
  const src = newImage.secure_url;
  const newCategory = category.split("").map((char, index) => {
    if(index === 0) return char.toUpperCase();
    return char;
  }).join("");

  const newPrice = price.toString() + "€";

  return (
    <section 
    className="flex flex-col justify-center items-center p-3 w-full">
      <Image
      className="object-cover h-[300px]"
      src={src}
      width={370}
      height={270}
      alt={title}/>
      
      <div className="flex justify-between items-center">
        <div className="w-full mt-3">
          <p className="font-bold">{title}</p>
          <p className="text-black opacity-60 font-bold">{newCategory}</p>
          <p className="opacity-75">{newPrice}</p>
        </div>
        <div>
          {/* Aquí irían los 2 botones de edit y borrar */}
        </div>
      </div>
    </section>
  )
}