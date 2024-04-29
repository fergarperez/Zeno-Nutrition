const { db } = require("@vercel/postgres")

async function seedUsers(client) {
  try {
    const createTable = await client.sql`
    CREATE TABLE IF NOT EXISTS usuarios (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL UNIQUE,
      apellidos VARCHAR(255),
      dirección TEXT,
      email TEXT UNIQUE,
      password TEXT,
      ciudad VARCHAR(255),
      pais VARCHAR(255),
      rol VARCHAR(30) NOT NULL
      );
    `;

    console.log(`Created "users" table`);

    return createTable;
  } catch(error) {
    console.error("Error seeding users:", error);
    throw error;
  }

}

async function seedProducts(client) {
  try {
    const createTable = await client.sql`
    CREATE TABLE IF NOT EXISTS productos (
      id VARCHAR(255) PRIMARY KEY,
      nombre VARCHAR(255) NOT NULL,
      categoria VARCHAR(255) NOT NULL,
      stock INT NOT NULL,
      descripcion TEXT NOT NULL,
      precio VARCHAR(30) NOT NULL,
      descuento VARCHAR(50)
      );
    `;

    console.log(`Created "productos" table`);

    return createTable;
  } catch(error) {
    console.error("Error seeding productos:", error);
    throw error;
  }

}

async function seedFotos(client) {
  try {
    const createTable = await client.sql`
    CREATE TABLE IF NOT EXISTS fotos (
      id SERIAL PRIMARY KEY,
      id_producto VARCHAR(255) NOT NULL,
      src TEXT NOT NULL,
      public_id TEXT NOT NULL UNIQUE,
      file_name VARCHAR(255) NOT NULL,
      FOREIGN KEY (id_producto) REFERENCES productos(id) ON DELETE CASCADE
      );
    `;

    console.log(`Created "fotos" table`);

    return createTable;
  } catch(error) {
    console.error("Error seeding fotos:", error);
    throw error;
  }

}

async function seedFlavours(client) {
  try {
    const createTable = await client.sql`
    CREATE TABLE IF NOT EXISTS sabores (
      id SERIAL PRIMARY KEY,
      id_producto VARCHAR(255) NOT NULL,
      sabor VARCHAR(50) NOT NULL,
      FOREIGN KEY (id_producto) REFERENCES productos(id) ON DELETE CASCADE
      );
    `;

    console.log(`Created "sabores" table`);

    return createTable;
  } catch(error) {
    console.error("Error seeding sabores:", error);
    throw error;
  }

}

async function seedPedidos(client) {
  try {
    const createTable = await client.sql`
    CREATE TABLE IF NOT EXISTS pedidos (
      id VARCHAR(255) PRIMARY KEY,
      id_usuario INT NOT NULL,
      total VARCHAR(30) NOT NULL,
      fecha TIMESTAMP NOT NULL,
      direccionEnvio TEXT NOT NULL,
      FOREIGN KEY (id_usuario) REFERENCES usuarios(id) ON DELETE CASCADE
      );
    `;

    console.log(`Created "pedidos" table`);

    return createTable;
  } catch(error) {
    console.error("Error seeding pedidos:", error);
    throw error;
  }

}

async function seedPedidosProductos(client) {
  try {
    const createTable = await client.sql`
    CREATE TABLE IF NOT EXISTS pedidos_productos (
      id_pedidos VARCHAR(255) NOT NULL,
      id_producto VARCHAR(255) NOT NULL,
      cantidad INT NOT NULL,
      FOREIGN KEY (id_producto) REFERENCES productos(id),
      FOREIGN KEY (id_pedidos) REFERENCES pedidos(id)
      );
    `;

    console.log(`Created "pedidos_productos" table`);

    return createTable;
  } catch(error) {
    console.error("Error seeding pedidos_productos:", error);
    throw error;
  }

}

async function main() {
  const client = await db.connect();

  await seedProducts(client);
  await seedUsers(client);
  await seedPedidos(client);
  await seedPedidosProductos(client);
  await seedFotos(client);
  await seedFlavours(client);

  await client.end();
}

main().catch((err) => {
  console.error(
    'An error occurred while attempting to seed the database:',
    err,
  );
});