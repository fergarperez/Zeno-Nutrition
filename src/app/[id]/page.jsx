import { getProductById } from "@/data/data";
import ProductPage from "./ProductPage";

export default async function Page({params}) {
  let id = params.id; 
  // TODO: 
  // Sería con el id hacer un fetch a la base de datos para recuperar el producto y mostrarlo aqui
  const producto = await getProductById(id);

  return (
    <ProductPage producto={producto}/>
  )
}