import { deleteProduct } from "@/data/data";
import { getServerSession } from "next-auth";

export default async function Page({params}) {
  const session = await getServerSession();

  if(session?.user?.name !== "admin" || !session) {
    redirect("/")
  }
  
  let id = params.id;
  await deleteProduct(id)

  return (
    <div className="text-3xl text-center font-bold mt-4">Borrando el producto</div>
  )
}