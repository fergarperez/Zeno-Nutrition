"use client";
import Image from "next/image";
import { editarProducto } from "@/data/actions";
import { useDropzone } from "react-dropzone";
import { useSearchParams } from "next/navigation";
import { useCallback, useState, useEffect } from "react";
import { getProductById, getCloudinaryImage, getImageById } from "@/data/data";

export default function EditarProducto() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id"); // Recuperamos el parametro del id de la URL
  const [producto, setProducto] = useState(null);
  const [file, setFile] = useState(null);

  useEffect(() => {
    async function fetchProductAndCloudinaryImages() {
      try {
        const prod = await getProductById(id); // Conseguimos el producto con el ?id
        setFile(await getImageById(id))
        const updatedProductos = await Promise.all(
          prod.map(async (prod) => {
            const image = await getCloudinaryImage(prod);
            return { ...prod, image };
          })
        );
        setProducto(updatedProductos[0]); // Update state of producto containing Cloudinary images
      } catch (error) {
        console.error('Error fetching data and Cloudinary images:', error);
      }
    }

    fetchProductAndCloudinaryImages();
  }, [id]);

  const [image, setImage] = useState(producto && producto.image[0].secure_url);
  const onDrop = useCallback(acceptedFiles => {

  }, []);

  const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop})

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
    <main className="m-3">
      <form action={editarProducto}
      className="flex flex-col justify-center items-center gap-6">
        <input type="number" value={id} required name="id"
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
          onChange={handleImageChange} defaultValue={producto && file.name}/>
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
  )
}