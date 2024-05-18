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
          <h1 className="text-2xl">No estas Loggeado</h1>
          <a href="/login" 
          className="mt-3 block bg-blue-600 text-white font-bold text-2xl
          p-3 rounded-full text-center">Iniciar Sesión</a>
        </section>
        :
        <section className="flex flex-col mt-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl">Hola, {session.user.name} </h2>
            <Image width={100} height={48}
            src={session?.user?.name === "admin" ? UserImage 
            : session?.user?.image} alt="User Profile Image" 
            className="rounded-full w-12"/>
          </div>
          <a href="/perfil" className="mt-3 block bg-blue-600 text-white font-bold text-2xl
          p-3 rounded-full text-center">Configura tu perfil</a>
          {
            session.user.name === "admin" &&
            <a href="/perfil/admin" className="mt-3 block bg-blue-600 text-white font-bold text-2xl
            p-3 rounded-full text-center">
              Ir al control del admin
            </a>
          }
          <button onClick={() => {signOut()}}
          className="mt-3 block bg-blue-600 text-white font-bold text-2xl
          p-3 rounded-full">Cerrar Sesión</button>
        </section>
      }
      
    </section>
  )
}