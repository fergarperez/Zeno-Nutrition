import { getUser } from "@/data/data"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation";
import { updateUser } from "@/data/actions";

export default async function Page() {
  const session = await getServerSession();
  if(!session) {
    redirect("/");
  }
  const user = await getUser(session?.user?.name)
  
  return (

    <main className="m-3 min-[450px]:max-w-[900px] min-[450px]:mx-auto">
      <h1 className="text-3xl font-bold p-3">Configura tu perfil</h1>
      <form action={updateUser}
      className="flex flex-col justify-center items-center gap-6 mt-3">
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Nombre: </p>
          <input type="text" required name="nombre"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={user && user.name}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Email: </p>
          <input type="text" required name="email"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={user && user.email}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Ciudad: </p>
          <input type="text" name="ciudad"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={user && user.ciudad}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Dirección: </p>
          <input type="text" name="direccion"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={user["dirección"]}/>
        </div>
        <input type="submit" value="Confirmar cambios" 
        className="mt-3 block bg-blue-600 text-white font-normal text-xl
        p-3 rounded-full text-center w-full"/>
      </form>
     </main> 
  )
}