import CarritoPage from "./CarritoPage";
import { getServerSession } from "next-auth";
import { getUser } from "@/data/data";

export default async function Carrito() {
  const session = await getServerSession();
  let user = null;
  if(session) {
    user = await getUser(session?.user?.name)
  }

  return (
    <CarritoPage user={user}/>
  )
}