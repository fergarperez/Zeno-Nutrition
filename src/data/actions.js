"use server";

import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { v2 as cloudinary } from "cloudinary";
import { getImageById, getProductById } from "./data";
import { signIn } from "next-auth/react";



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
  revalidatePath("/perfil/admin");
  redirect("/perfil/admin");
}

async function createImage(file, name) {
    let image = {};
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    try {
      const res = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({
          folder: "zeno-nutrition"
        }, (error, res) => {
          if (error) {
            reject(error);
          } else {
            resolve(res);
          }
        }).end(buffer);
      });

      console.log("Image uploaded");
      image = {...res};
    } catch (error) {
      console.error(error);
    }
  const url = image.secure_url;
  const publicId = image.public_id;

  await sql`
  INSERT INTO fotos (id_producto, src, public_id, file_name)
  VALUES ((SELECT id FROM productos where nombre = ${name}), ${url}, ${publicId}, ${file.name});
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

export async function editarProducto(formData) {

  const sabores = formData.getAll("sabores");

  const form = {
    id: formData.get("id"),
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
  UPDATE productos 
  SET nombre = ${form.name} , categoria = ${form.category}, stock = ${form.stock}, descripcion = ${form.description}, precio = ${form.price}
  WHERE id = ${form.id}
  `;
  
  const product = await getProductById(form.id)

  await updateImage(file, product.imagen.public_id, form.id)
  if(sabores) {
    await updateFlavour(form.name, sabores, form.id)
  }

  console.log(`Product Updated`);

  revalidatePath("/perfil/admin")
  redirect("/perfil/admin");
}

async function updateImage(file, publicId, id) {

  if(file.name === "undefined") {
    return;
  }

  if(file.name !== "undefined") {
    let image = {};
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    try {
      const res = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({
          public_id: publicId
        }, (error, res) => {
          if (error) {
            reject(error);
          } else {
            resolve(res);
          }
        }).end(buffer);
      });

      image = {...res};
    } catch (error) {
      console.error(error);
    }
    const url = image.secure_url;

    await sql`
    UPDATE fotos 
    SET file_name = ${file.name}, src = ${url}
    WHERE id_producto = ${id}
    `;
  }
}

async function updateFlavour() {
  return;
}

