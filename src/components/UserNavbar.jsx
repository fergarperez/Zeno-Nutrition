import { signOut, useSession } from "next-auth/react"
import Image from "next/image"
import XIcon from "@/assets/icons/x.svg"
import UserImage from "@/assets/images/default-avatar-photo-placeholder-profile-picture-vector.jpg"
import { useRef } from "react";
 
export default function UserNavbar() {
  const {data: session} = useSession();
  const userNav = useRef();

  function handleClick() {
    if(userNav.current.classList.value.includes("active")) {
      userNav.current.classList.remove("animate-slideRight")
      userNav.current.classList.add("animate-slideOutRight")
    }

    setTimeout(() => {
      userNav.current.classList.remove("animate-slideOutRight")
      userNav.current.classList.add("animate-slideRight")
      userNav.current.classList.remove("active")
    }, 1000)
  }

  return (
    <section className="fixed bg-white w-full z-20 top-0 right-0 
    animate-slideRight hidden p-4 h-screen sm:max-w-96"
    ref={userNav}>
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Perfil</h2>
        <Image src={XIcon} width={24} height={24} alt="X Icon"
        onClick={handleClick} className="cursor-pointer"/>
      </div>
      {
        !session ?
        <section className="mt-6">
          <h1 className="text-2xl">No estás Logueado</h1>
          <a href="/login" 
          className="btn text-lg w-full mt-3">Iniciar Sesión</a>
        </section>
        :
        <section className="flex flex-col mt-6 gap-2">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl">Hola, {session.user.name} </h2>
            <Image width={100} height={48}
            src={session?.user?.name === "admin" ? UserImage 
            : session?.user?.image} alt="User Profile Image" 
            className="rounded-full w-12"/>
          </div>
          <a href="/perfil" className="btn text-lg">Configura tu perfil</a>
          {
            session.user.name === "admin" &&
            <a href="/perfil/admin" className="btn text-lg">
              Ir al control del admin
            </a>
          }
          <button onClick={() => {signOut()}}
          className="btn text-lg">Cerrar Sesión</button>
        </section>
      }
      
    </section>
  )
}