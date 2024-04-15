import { deleteProduct } from "@/data/data";

export default async function Page({params}) {
  let id = params.id;
  await deleteProduct(id)

  return (
    <div className="text-3xl text-center font-bold mt-4">Borrando el producto</div>
  )
}