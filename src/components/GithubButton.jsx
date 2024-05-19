"use client"
import { signIn } from "next-auth/react"
import Image from 'next/image';
import GithubIcon from "@/assets/icons/github-icon.svg"


export default function GithubButton() {

  function handleClick() {
    signIn("github");
  }

  return (
    <button onClick={handleClick}
    className="border-[1px] border-black w-full rounded-3xl py-3
    hover:bg-gray-100 hover:ease-in-out duration-300">
      <div className="flex justify-center items-center w-full gap-3">
        <Image src={GithubIcon} alt="Github Icon" width={24} height={24}/>
        <p className="font-medium">Inicia Sesión con Github</p>
      </div>
    </button>
  )
}