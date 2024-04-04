const {db} = require("@vercel/postgres")

async function seedUsers(client) {
  try {
    const createTable = await client.sql`
    CREATE TABLE IF NOT EXISTS usuarios (
      id SERIAL PRIMARY KEY,
      id_pedido INT NOT NULL,
      name VARCHAR(255) NOT NULL,
      apellidos VARCHAR(255) NOT NULL,
      dirección TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      ciudad VARCHAR(255) NOT NULL,
      pais VARCHAR(255) NOT NULL,
      FOREIGN KEY (id_pedido) REFERENCES pedidos(id)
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
      id SERIAL PRIMARY KEY,
      nombre VARCHAR(255) NOT NULL,
      categoria VARCHAR(255) NOT NULL,
      stock INT NOT NULL,
      descripcion TEXT NOT NULL,
      precio VARCHAR(30) NOT NULL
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
      id_producto INT NOT NULL,
      src TEXT NOT NULL,
      FOREIGN KEY (id_producto) REFERENCES productos(id)
      );
    `;

    console.log(`Created "fotos" table`);

    return createTable;
  } catch(error) {
    console.error("Error seeding fotos:", error);
    throw error;
  }

}

async function seedPedidos(client) {
  try {
    const createTable = await client.sql`
    CREATE TABLE IF NOT EXISTS pedidos (
      id SERIAL PRIMARY KEY,
      total VARCHAR(30) NOT NULL,
      fecha TIMESTAMP NOT NULL,
      direccionEnvio TEXT NOT NULL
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
      id_pedidos INT NOT NULL,
      id_producto INT NOT NULL,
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
  await seedPedidos(client);
  await seedPedidosProductos(client);
  await seedUsers(client);
  await seedFotos(client);

  await client.end();
}

main().catch((err) => {
  console.error(
    'An error occurred while attempting to seed the database:',
    err,
  );
});