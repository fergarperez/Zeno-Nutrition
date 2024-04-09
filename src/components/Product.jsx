"use client"
import Image from "next/image"
import Link from "next/link";

export default function Producto({ id, title, price, category, image }) {

  const newCategory = category.split("").map((char, index) => {
    if(index === 0) return char.toUpperCase();
    return char;
  }).join("");

  const newPrice = price.toString().includes(".") ? price.toString().replace(".", ",") : price.toString();

  return (
    <Link href={`/${id}`}
    className="flex flex-col justify-center items-center p-3 w-full">
      <Image
      className="object-contain h-[280px]"
      src={image}
      width={300}
      height={300}
      alt={title}/>
      
      <div className="w-full mt-6">
        <p className="font-bold">{title}</p>
        <p className="text-black opacity-60 font-bold">{newCategory}</p>
        <p className="opacity-75">{`${newPrice}€`}</p>
      </div>
    </Link>
  )
}