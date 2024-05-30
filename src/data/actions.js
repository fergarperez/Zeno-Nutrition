"use server";

import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { v2 as cloudinary } from "cloudinary";
import { getProductById, getUser } from "./data";
import { Resend } from "resend"; 



cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUDNAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function insertProduct(formData) {
  const crypto = require("crypto");
  const id = crypto.randomUUID();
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
  INSERT INTO productos (id, nombre, categoria, stock, descripcion, precio)
  VALUES (${id}, ${form.name}, ${form.category}, ${form.stock}, ${form.description}, ${form.price})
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
  console.log("he")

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

  console.log(form)
  const file = form.image;


  await sql`
  UPDATE productos 
  SET nombre = ${form.name} , categoria = ${form.category}, stock = ${form.stock}, descripcion = ${form.description}, precio = ${form.price}
  WHERE id = ${form.id}
  `;
  
  const product = await getProductById(form.id)
  console.log(product)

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

export async function createOrder(formData) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const crypto = require("crypto")
  const id = crypto.randomUUID()

  const form = {
    name: formData.get("nombre"),
    email: formData.get("email"),
    city: formData.get("ciudad"),
    direction: formData.get("direccion"),
    cart: formData.get("carrito"),
    total: formData.get("total")
  };

  const date = new Date()

  const cart = JSON.parse(form.cart);

  let emailBody = `<h1>Pedido ${id}</h1>
    <p>Estimado/a ${form.name},</p>
    <p>Tu pedido ${id} ha sido aceptado.</p>
    <p>Aquí tienes un resumen de tu pedido y los detalles de entrega:</p>
    <ul>
      <li><strong>Nombre:</strong> ${form.name}</li>
      <li><strong>Email:</strong> ${form.email}</li>
      <li><strong>Ciudad:</strong> ${form.city}</li>
      <li><strong>Dirección:</strong> ${form.direction}</li>
    </ul>
    <p>Detalle del pedido:</p>
    <table border="1">
    <tr>
      <th>Producto</th>
      <th>Precio unitario</th>
      <th>Cantidad</th>
      <th>Total</th>
    </tr>`;

  cart.forEach((item) => {
    const itemTotal = item.precio * item.cantidad;
    emailBody += `
    <tr>
      <td>${item.nombre}</td>
      <td>${item.precio}€</td>
      <td>${item.cantidad}</td>
      <td>${itemTotal}€</td>
    </tr>`;
  });

  emailBody += `
    <tr>
      <td colspan="3"><strong>Total:</strong></td>
      <td>${form.total}€</td>
    </tr>
    </table>
    <br>
    <p>Debes ingresar ${form.total}€ a esta cuenta: ES 3132 3133 4214 3131</p>`;

await sql`INSERT INTO pedidos (id, total, fecha, direccionenvio)
VALUES (${id}, ${form.total}, ${date}, ${form.direction})`

cart.forEach(async (product) => {
    await sql`INSERT INTO pedidos_productos(id_pedidos, id_producto, cantidad)
    VALUES (${id}, ${product.id}, ${product.cantidad})`;

    // Aqui hay que restar la cantidad al stock
    await sql`UPDATE productos
             set stock = ${product.stock - product.cantidad}
             where id = ${product.id}`
  })


const res = await sql`SELECT * FROM usuarios WHERE name = 'admin'`;
const admin = res.rows[0];

let emailBodyAdmin = `<h1>Pedido ${id}</h1>
    <p>Aquí tienes un resumen del pedido y los detalles de la entrega:</p>
    <ul>
      <li><strong>Nombre:</strong> ${form.name}</li>
      <li><strong>Email:</strong> ${form.email}</li>
      <li><strong>Ciudad:</strong> ${form.city}</li>
      <li><strong>Dirección:</strong> ${form.direction}</li>
    </ul>
    <p>Detalle del pedido:</p>
    <table border="1">
    <tr>
      <th>Producto</th>
      <th>Precio unitario</th>
      <th>Cantidad</th>
      <th>Total</th>
    </tr>`;

  cart.forEach((item) => {
    const itemTotal = item.precio * item.cantidad;
    emailBodyAdmin += `
    <tr>
      <td>${item.nombre}</td>
      <td>${item.precio}€</td>
      <td>${item.cantidad}</td>
      <td>${itemTotal}€</td>
    </tr>`;
  });

  emailBodyAdmin += `
    <tr>
      <td colspan="3"><strong>Total:</strong></td>
      <td>${form.total}€</td>
    </tr>
    </table>`;

  await resend.emails.send({
    from: 'Zeno Nutrition <onboarding@resend.dev>',
    to: `${admin.email}`,
    subject: `Pedido Zeno Nutrition ${id}`,
    html: emailBodyAdmin,
  });

  await resend.emails.send({
    from: 'Zeno Nutrition <onboarding@resend.dev>',
    to: `${form.email}`,
    subject: `Pedido Zeno Nutrition ${id}`,
    html: emailBody,
  });
  
  revalidatePath("/");
  redirect("/carrito/finalizada")
}

export async function updateUser(formData) {
  
  const form = {
    name: formData.get("nombre"),
    email: formData.get("email"),
    ciudad: formData.get("ciudad"),
    direccion: formData.get("direccion"),
  };

  await sql`
  UPDATE usuarios 
  SET name = ${form.name}, email = ${form.email}, dirección = ${form.direccion}, ciudad = ${form.ciudad}
  WHERE email = ${form.email}
  `;
}

export async function changePassword(formData) {
  const bcrypt = require("bcrypt");

  const form = {
    name: formData.get("name"),
    password: formData.get("password"),
    newPassword: formData.get("newPassword"),
  };

  const user = await getUser(form.name);
  
  if(!user) {
    return { 
      error: "Usuario o contraseña incorrectos",
      status: 401
    }
  }


  if(bcrypt.compareSync(form.password, user.password)) {
    bcrypt.hash(form.newPassword, 10).then(async function(hash) {
      await sql`UPDATE usuarios 
      SET password = ${hash}
      WHERE id = ${user.id}`
    })
    return {
      status: 200
    }
    redirect("/login")
  } else {
    return { 
      error: "Usuario o contraseña incorrectos",
      status: 401
    }
  } 

}

export async function changeEmail(formData) {

  const form = {
    name: formData.get("name"),
    email: formData.get("email"),
    newEmail: formData.get("newEmail"),
  };

  const user = await getUser(form.name);
  
  if(!user) {
    return { 
      error: "Usuario o email incorrectos",
      status: 401
    }
  }

  
  if(user.email === form.email) {

    const emails = await sql`SELECT email FROM usuarios`;
    const notEqual = emails.rows.find(email => { // esto nos devuelve si coincide con algún correo
                                                // que ya ha sido guardado en la base de datos
      if(email.email === form.newEmail) {
        return email; 
      }

    });

    // Aquí comprobamos la respuesta, y si ha coincidido devolvemos el error
    if(typeof notEqual === "object" && notEqual !== undefined) {
      return { 
        error: "Este correo ya existe, porfavor use otro",
        status: 401
      };
    }

    await sql`UPDATE usuarios 
    SET email = ${form.newEmail}
    WHERE id = ${user.id}`

    return {
      status: 200
    }
  } else {
    return { 
      error: "Usuario o email incorrectos",
      status: 401
    }
  }
  
}

