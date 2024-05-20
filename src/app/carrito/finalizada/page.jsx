"use client"

import ArrowLeft from "@/assets/icons/ArrowLeft"
import { useEffect } from "react";

export default function Page() {
  useEffect(() => { 
    if (typeof window !== 'undefined') {
      localStorage.removeItem("cart");
    }
  }, []);

  return (
    <main className="m-3">
      <h1 className="text-3xl font-bold">Compra finalizada</h1>
      <p className="mt-2 text-lg">Se ha completado correctamente tu pedido</p>
      <a href="/" className="mt-6 text-lg text-blue-700">
        <div className="flex items-center gap-1">
          <ArrowLeft />
          <p>Volver a la página principal</p>
        </div>
      </a>
    </main>
  )
}