"use client"
import Image from "next/image"
import TrashIcon from "@/assets/icons/trash-icon.svg"
import DeleteIcon from "@/assets/icons/minus.svg"
import AddIcon from "@/assets/icons/plus.svg"
import { useCart } from "@/hooks/useCart"

export default function CartProduct({product}) {
  const { removeItemFromCart } = useCart();

  return (
    <section
    className="flex flex-col justify-center items-center p-3 w-full gap-6">
      <div className="flex justify-between items-center gap-5 self-start">
        <Image
        className="object-contain"
        src={product.image}
        width={85}
        height={85}
        alt={product.title}/>
        
        <div className="flex flex-col justify-center items-start w-full">
          <p className="font-bold">{product.title}</p>
          <p className="text-black opacity-60 font-bold">{product.category}</p>
        </div>
      </div>
      <div className="flex justify-between items-center w-full gap-3">
        <div className="flex justify-between items-center bg-[#D9D9D9] gap-9 p-3 rounded-xl">
          <Image src={DeleteIcon} alt="Substract Icon" width={24} height={24}
          className="cursor-pointer"/>
          <p className="text-2xl">1</p>
          <Image src={AddIcon} alt="Substract Icon" width={24} height={24}
          className="cursor-pointer"/>
        </div>
        <Image src={TrashIcon} alt="Trash Cart Icon" width={36} height={36}
        onClick={() => removeItemFromCart(product)}
        className="cursor-pointer"/>
        <p className="opacity-75 text-xl">{`${product.price}€`}</p>
      </div>
    </ section>
  )
}