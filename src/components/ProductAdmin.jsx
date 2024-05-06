"use client"
import Image from "next/image"
import Link from "next/link"
import EditIcon from "@/assets/icons/edit-icon.svg"
import DeleteIcon from "@/assets/icons/delete-icon.svg"

export default function ProductAdmin({ id, filter, title, price, category, imagen }) {
  // FIXME: Si image es un array de varios, hacer un .find del que tenga el mismo title
  const src = imagen.src;
  const newCategory = category.split("").map((char, index) => {
    if(index === 0) return char.toUpperCase();
    return char;
  }).join("");

  const newPrice = price.toString() + "€";

  return (
    <section 
    className="flex flex-col justify-center items-center py-3 w-full ">
      <Image
      className="object-cover h-[300px] min-[450px]:h-[120px] min-[450px]:object-contain"
      src={src}
      width={370}
      height={270}
      alt={title}/>
      
      <div className="flex justify-between items-between w-full">
        <div className="w-full mt-3">
          <p className="font-bold">{title}</p>
          <p className="text-black opacity-60 font-bold">{newCategory}</p>
          <p className="opacity-75">{newPrice}</p>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <Link href={`/perfil/admin/${filter.toLowerCase()}/editar?id=${id}`}>
            <Image src={EditIcon} alt="Edit product icon" width={24} height={24}
            className="bg-[#D9D9D9] rounded-md"/>
          </Link>
          <Link href={`/perfil/admin/${filter.toLowerCase()}/borrar/${id}`}>
            <Image src={DeleteIcon} alt="Edit product icon" width={24} height={24}
            className="bg-[#D9D9D9] rounded-md"/>
          </Link>
        </div>
      </div>
    </section>
  )
}