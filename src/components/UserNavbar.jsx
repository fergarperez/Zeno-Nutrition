import { signOut, useSession } from "next-auth/react"

export default function UserNavbar() {
  const {data: session} = useSession();

  return (
    <section className="fixed bg-white w-full z-20 top-0 right-0 animate-slideRight hidden p-4 h-screen">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Perfil</h2>
        <a href="/" className="">Zeno Nutrition</a>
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
          <button onClick={() => {signOut()}}>Cerrar Sesion</button>
        </section>
      }
      
    </section>
  )
}