"use client";
import Image from "next/image";
import { editarProducto } from "@/data/actions";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { getProductById} from "@/data/data";
import { useSession } from "next-auth/react";
import RouterBack from "@/components/RouterBack";

export default function EditarProducto() {
  const {data: session} = useSession();
  const router = useRouter();
  
  useEffect(() => {
    if (!session || session.user?.name !== "admin") {
      router.back();
    }
  }, [session, router]);

  const searchParams = useSearchParams();
  const id = searchParams.get("id"); // Recuperamos el parametro del id de la URL
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    async function fetchProductAndCloudinaryImages() {
      try {
        const prod = await getProductById(id); // Conseguimos el producto con el ?id
        setProducto(prod); 
      } catch (error) {
        console.error('Error fetching data and Cloudinary images:', error);
      }
    }

    fetchProductAndCloudinaryImages();
  }, [id]);

  const [image, setImage] = useState(producto && producto.imagen.src);

  async function handleImageChange(e) {
    e.preventDefault();
    const file = e.target.files[0];
    const src = URL.createObjectURL(file);
    setImage(src);
  }

  function handleSaborChange(e) {
    if(e.target.value) {
      const div = document.createElement("div");
      const p = document.createElement("p");
      p.textContent = "Sabores"
      const input = document.createElement("input");
      input.type = "text";
      input.name = "sabores";
      input.className = "border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1";
      input.onchange = handleSaborChange;
      div.append(p);
      div.append(input);
      e.target.after(div)
    }
  }

  return (
    <Suspense fallback={<div>Loading ...</div>}>
      <main className="m-3 min-[450px]:max-w-[600px] min-[450px]:mx-auto">
        <RouterBack />
        <h1 className="font-semibold text-3xl mb-6">
          <p className="mb-3">Editando el Producto </p>
          <p>{producto && producto.nombre}</p>
        </h1>
        <form action={editarProducto}
        className="flex flex-col justify-center items-center gap-6">
        <input type="number" defaultValue={id} required name="id"
        className="hidden"/>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Nombre: </p>
          <input type="text" required name="nombre"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={producto && producto.nombre}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Categoría: </p>
          <input type="text" required name="category"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={producto && producto.categoria}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Imagen: </p>
          <input type="file" name="imagen" accept="image/*"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          onChange={handleImageChange} defaultValue={producto && producto.imagen.file_name}/>
          {
            image && 
            <Image src={image} width={200}
            height={200} objectFit="contain" alt="Product Image Uploaded"
            className="m-3"/>
          }
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <div>
            <p>Sabor: </p>
            <input type="text" name="sabores" onChange={handleSaborChange}
            className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
            disabled/>
          </div>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Stock: </p>
          <input type="number" required name="stock"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={producto && producto.stock}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Descripción: </p>
          <textarea required name="descripcion" rows={6}
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={producto && producto.descripcion}/>
        </div>
        <div className="border-2 border-[#D9D9D9] p-2 rounded-md w-full">
          <p>Precio: </p>
          <input type="number" required name="precio"
          className="border-2 border-[#D9D9D9] rounded-md w-full mt-4 p-1"
          defaultValue={producto && producto.precio}/>
        </div>
        <input type="submit" value="Editar Producto" 
        className="mt-3 block bg-blue-600 text-white font-normal text-xl
        p-3 rounded-full text-center w-full"/>
      </form>
     </main> 
    </Suspense>
  )
}