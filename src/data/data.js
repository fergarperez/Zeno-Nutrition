"use server"
import { sql } from "@vercel/postgres"
import OrangeProducts from "@/assets/images/orange-products-banner.svg"
import AncientNutritients from "@/assets/images/ancient-nutritients-banner.svg"
import LuminProducts from "@/assets/images/lumin-products-banner.svg"
import { v2 as cloudinary } from "cloudinary"
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUDNAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})


export async function getProductsBanner() {
  return [
    {
      id: 1,
      image: LuminProducts,
      title: "Lumin Products Suplements Banner"
    },
    {
      id: 2,
      image: OrangeProducts,
      title: "Orange Suplements Banner"
    },
    {
      id: 3,
      image: AncientNutritients,
      title: "Ancient Nutritients Suplements Banner"
    },
  ]
}

export async function getProductsExample() {
  return [
    {
      "id": 1,
      "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
      "price": 109.95,
      "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
      "category": "men's clothing",
      "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
      "rating": {
        "rate": 3.9,
        "count": 120
      }
    },
    {
      "id": 2,
      "title": "Mens Casual Premium Slim Fit T-Shirts ",
      "price": 22.30,
      "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
      "category": "men's clothing",
      "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
      "rating": {
        "rate": 4.1,
        "count": 259
      }
    },
    {
      "id": 3,
      "title": "Mens Cotton Jacket",
      "price": 55.99,
      "description": "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.",
      "category": "men's clothing",
      "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
      "rating": {
        "rate": 4.7,
        "count": 500
      }
    },
    {
      "id": 4,
      "title": "Mens Casual Slim Fit",
      "price": 15.99,
      "description": "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
      "category": "men's clothing",
      "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg",
      "rating": {
        "rate": 2.1,
        "count": 430
      }
    },
    {
      "id": 5,
      "title": "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
      "price": 695,
      "description": "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl. Wear facing inward to be bestowed with love and abundance, or outward for protection.",
      "category": "jewelery",
      "image": "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
      "rating": {
        "rate": 4.6,
        "count": 400
      }
    }
  ];
}

export async function getAllUsers() {
    const res = await sql`SELECT * FROM usuarios`;
    return res.rows;
}

export async function getImage(prod) {
  const res = await sql`SELECT * FROM fotos WHERE id_producto = ${prod.id}`;
  return res.rows[0];
}

export async function getImageById(id) {
  const res = await sql`SELECT * FROM fotos WHERE id_producto = ${id}`;
  return res.rows[0];
}

export async function getProducts() {
  const res = await sql`SELECT * FROM productos`;
  const products = res.rows;
  const newProductsPromises = products.map(async (prod) => {
    const imagen = await getImageById(prod.id);
    return {...prod, imagen}
  })
  const newProducts = await Promise.all(newProductsPromises);
  return newProducts;
}

export async function getProductsByInput(query) {
  const res = await sql`SELECT * FROM productos WHERE nombre ILIKE ${'%' + query + '%'}`;
  const products = res.rows;
  const newProductsPromises = products.map(async (prod) => {
    const imagen = await getImageById(prod.id);
    return {...prod, imagen}
  })
  const newProducts = await Promise.all(newProductsPromises);
  return newProducts;
}

export async function getProductById(id) {
  const res = await sql`SELECT * FROM productos WHERE id = ${id}`
  const product = res.rows;
  const newProduct = await Promise.all(product.map(async (prod) => {
    const imagen = await getImageById(prod.id);
    return {...prod, imagen};
  }));
  return newProduct[0];
}

export async function getCategories() {
  const res = await sql`SELECT categoria FROM productos GROUP BY categoria`
  return res.rows
}

export async function getProductsByCategory(category) {
  const res = await sql`SELECT * FROM productos where categoria = ${category}`
  const products = res.rows;
  const newProductsPromises = products.map(async (prod) => {
    const imagen = await getImageById(prod.id);
    return {...prod, imagen}
  })
  const newProducts = await Promise.all(newProductsPromises);
  return newProducts;
}

export async function getProdcutsInOffer() {
  const res = await sql`SELECT * FROM productos WHERE descuento IS NOT NULL`
  const products = res.rows;
  const newProductsPromises = products.map(async (prod) => {
    const imagen = await getImageById(prod.id);
    return {...prod, imagen}
  })
  const newProducts = await Promise.all(newProductsPromises);
  return newProducts;
}

export async function deleteProduct(id) {

  const image = await getImageById(id)
  
  await sql`DELETE FROM productos WHERE id = ${id}`;

  cloudinary.uploader.destroy(`${image.public_id}`)

  revalidatePath("/");
  revalidatePath("/perfil/admin")
  redirect("/perfil/admin");
}

export async function checkLogin(name, password) {
  const bcrypt = require("bcrypt");

  const user = await getUser(name);

  if (!user) {
    console.log("User not found");
    return; // Or handle this case appropriately
  }

  //Cogemos la pass hasheada de la bd y vemos si coincide
  const passwordDB = user.password;

  // Checkeamos si ha ido bien y tiene respuesta y luego lo seteamos a la sesion
  if(bcrypt.compareSync(password, passwordDB)) {
    console.log("Coincide")
    return {...user};
  } else {
    console.log("ERROR, la contraseña no coincide");
    return false;
  } 
}

export async function insertUser(user) {
  const res = await sql`SELECT * FROM usuarios WHERE name = ${user.name}`
  if(res.rows.length === 0) {
    await sql`INSERT INTO usuarios (name, email, rol)
    VALUES (${user.name}, ${user.email}, 'registrado')`
  }
}

export async function getUser(name) {
  const res = await sql`SELECT * FROM usuarios WHERE name = ${name}`
  return res.rows[0];
}