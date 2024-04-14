"use server";

import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { v2 as cloudinary } from "cloudinary";



cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUDNAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function insertProduct(formData) {

  const sabores = formData.getAll("sabores");

  const form = {
    name: formData.get("nombre"),
    category: formData.get("category"),
    image: formData.get("imagen"),
    flavour: sabores,
    stock: +formData.get("stock"),
    description: formData.get("descripcion"),
    price: formData.get("precio")
  };

  const file = form.image;

  
  await sql`
  INSERT INTO productos (nombre, categoria, stock, descripcion, precio)
  VALUES (${form.name}, ${form.category}, ${form.stock}, ${form.description}, ${form.price})
  `;
  
  await createImage(file, form.name)
  if(sabores) {
    await createFlavour(form.name, sabores)
  }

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
    folder: "zeno-nutrition"
  }, (error, res) => {
    if(error) {
      console.error(error)
    } else {
      console.log("Imagen subida")
    }
  }).end(buffer);

  await sql`
  INSERT INTO fotos (id_producto, src)
  VALUES ((SELECT id FROM productos where nombre = ${name}), ${name})
  `;
}

async function createFlavour(name ,flavour) {
  if(!flavour) return;

  if(flavour && flavour.length === 1) await sql`
  INSERT INTO fotos (id_producto, sabor)
  VALUES ((SELECT id FROM productos where nombre = ${name}), ${flavour})
  `;

  if(flavour && flavour.length > 1) {
    flavour.forEach(async (sabor) => {
      await sql`
      INSERT INTO fotos (id_producto, sabor)
      VALUES ((SELECT id FROM productos where nombre = ${name}), ${sabor})
      `;
    })
  }
}