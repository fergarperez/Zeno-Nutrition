"use client"
import { useEffect, useState } from "react";
import Image from "next/image";
import { insertProduct } from "@/data/actions";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import RouterBack from "@/components/RouterBack";

export default function FormCreateProduct() {
  const [image, setImage] = useState(null);

  const {data: session} = useSession();
  const router = useRouter();
  
  useEffect(() => {
    if (!session || session.user?.name !== "admin") {
      router.back();
    }
  }, [session, router]);

  async function handleImageChange(e) {
    e.preventDefault();
    const file = e.target.files[0];
    const src = URL.createObjectURL(file);
    setImage(src);
  }

  return (
    <main className="m-3 min-[450px]:max-w-[600px] min-[450px]:mx-auto">
      <RouterBack />
      <h1 className="font-semibold text-3xl mb-6">Crea un Producto</h1>
      <form action={insertProduct}
      className="flex flex-col justify-center items-center gap-6">
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Nombre: </p>
          <input type="text" required name="nombre"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Categoría: </p>
          <input type="text" required name="category"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Imagen: </p>
          <input type="file" required name="imagen" accept="image/*"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          onChange={handleImageChange}/>
          {
            image && 
            <Image src={image} width={200}
            height={200} objectFit="contain" alt="Product Image Uploaded"
            className="m-3"/>
          }
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full hidden">
          <div>
            <p>Sabor: </p>
            <input type="text" name="sabores" 
            className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
            disabled/>
          </div>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Stock: </p>
          <input type="number" required name="stock"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Descripción: </p>
          <textarea required name="descripcion" rows={6}
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Precio: </p>
          <input type="number" required name="precio"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"/>
        </div>
        <input type="submit" value="Añadir Producto" 
        className="mt-3 block bg-blue-600 text-white font-normal text-xl
        p-3 rounded-full text-center w-full"/>
      </form>
    </main>
  )
}