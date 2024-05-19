"use client"
import { signIn } from "next-auth/react"
import Image from 'next/image';
import GoogleIcon from "@/assets/icons/google.svg"


export default function GoogleButton() {

  function handleClick() {
    signIn("google");
  }

  return (
    <button onClick={handleClick}
    className="border-[1px] border-black w-full rounded-3xl py-3
    hover:bg-gray-100 hover:ease-in-out duration-300">
      <div className="flex justify-center items-center w-full gap-3">
        <Image src={GoogleIcon} alt="Google Icon" width={24} height={24}/>
        <p className="font-medium">Inicia Sesión con Google</p>
      </div>
    </button>
  )
}