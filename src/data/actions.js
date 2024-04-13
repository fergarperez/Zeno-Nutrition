"use server";

import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { join } from "path";
import { writeFile } from "fs/promises";
import { v2 as cloudinary } from "cloudinary"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUDNAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function insertProduct(formData) {

  const form = {
    name: formData.get("nombre"),
    category: formData.get("category"),
    image: formData.get("imagen"),
    stock: +formData.get("stock"),
    description: formData.get("descripcion"),
    price: formData.get("precio")
  };

  const file = form.image;

  createImage(file, form.name)

  await sql`
  INSERT INTO productos (nombre, categoria, stock, descripcion, precio)
  VALUES (${form.name}, ${form.category}, ${form.stock}, ${form.description}, ${form.price})
  `;


  console.log(`Product Created`);

  revalidatePath("/");
  revalidatePath("/perfil/admin")
  redirect("/perfil/admin");
}

async function createImage(file, name) {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  cloudinary.uploader.upload_stream({
    public_id: name,
    folder: "zeno-nutrtion"
  }, (error, res) => {
    if(error) {
      console.error(error)
    } else {
      console.log("Imagen subida")
    }
  }).end(buffer);

  await sql`
  INSERT INTO fotos (id_producto, src)
  VALUES ((SELECT id form productos where nombre = ${name}), ${name})
  `;
}