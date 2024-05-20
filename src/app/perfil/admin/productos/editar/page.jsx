import { Suspense } from "react";
import EditarProducto from "./EditarProducto";

export default async function Page() {
  return (
    <Suspense fallback={<div>Loading ...</div>}>
      <EditarProducto />
    </Suspense>
  )
}