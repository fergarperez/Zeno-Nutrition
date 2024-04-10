import { signOut, useSession } from "next-auth/react"
import Image from "next/image"
import XIcon from "@/assets/icons/x.svg"
import { useRef } from "react";
 
export default function UserNavbar() {
  const {data: session} = useSession();
  const userNav = useRef();

  function handleClick() {
    if(userNav.current.classList.value.includes("active")) {
      userNav.current.classList.remove("active")
    }
  }

  return (
    <section className="fixed bg-white w-full z-20 top-0 right-0 
    animate-slideRight hidden p-4 h-screen"
    ref={userNav}>
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Perfil</h2>
        <Image src={XIcon} width={24} height={24} alt="X Icon"
        onClick={handleClick} className="cursor-pointer"/>
      </div>
      {
        !session ?
        <section>
          <h1 className="">No estas Loggeado</h1>
          <a href="/login">Iniciar Sesión</a>
        </section>
        :
        <section className="flex flex-col">
          <h2>Hola, {session.user.name} </h2>
          <a href="/perfil">Configura tu perfil</a>
          {
            session.user.rol === "admin" ?
            <a href="/admin">Ir al control del admin</a>
            :
            <a className="hidden"></a>
          }
          <button onClick={() => {signOut()}}>Cerrar Sesion</button>
        </section>
      }
      
    </section>
  )
}