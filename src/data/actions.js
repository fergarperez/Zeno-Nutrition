"use server";

import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function insertProduct(formData) {

  const form = {
    name: formData.get("nombre"),
    category: formData.get("category"),
    image: formData.get("imagen"),
    stock: +formData.get("stock"),
    description: formData.get("descripcion"),
    price: formData.get("precio")
  };

  const src = URL.createObjectURL(form.image);

  await sql`
  INSERT INTO productos (nombre, categoria, stock, descripcion, precio)
  VALUES (${form.name}, ${form.category}, ${form.stock}, ${form.description}, ${form.price})
  `;

  console.log(`Product Created`);

  await insertImage(form.name, src);

  revalidatePath("/");
  revalidatePath("/perfil/admin")
  redirect("/perfil/admin");
}

async function insertImage(name, src) {
  await sql`
  INSERT INTO fotos (id_producto, src)
  VALUES ((SELECT id FROM productos WHERE nombre = ${name}), ${src})
  `;

  console.log(`Images Inserted in product: ${name}`);
}