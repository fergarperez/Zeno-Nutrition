# Zeno Nutrition

E-commerce *full-stack* de alimentación, suplementos y nutrición deportiva. Incluye tienda con carrito (invitados y usuarios registrados), filtrado y búsqueda de productos, y un panel de administración para gestionar el catálogo.

> Proyecto personal de Fernando Garfella. El diseño UI/UX se realizó previamente en Figma, junto con el modelo Entidad-Relación de la base de datos.

## Funcionalidades

**Tienda**
- Catálogo de productos con filtrado por categoría, búsqueda y sección de promociones.
- Página de detalle de producto con sabores/variantes.
- Carrito de compras para **invitados y usuarios registrados**.
- Checkout y confirmación de pedido, con envío de correo (Resend).
- Tema claro/oscuro y diseño responsive (mobile first).

**Usuarios**
- Registro e inicio de sesión con credenciales, **Google** y **GitHub** (NextAuth).
- Perfil de usuario: datos personales, cambio de email y contraseña, restauración de contraseña.

**Panel de administración**
- CRUD de productos con subida de imágenes (Cloudinary).
- Gestión de usuarios y facturas/pedidos.

## Stack

| Área | Tecnología |
|---|---|
| Framework | Next.js 14 (App Router, Server Actions) y React 18 |
| Estilos | Tailwind CSS, daisyUI, Radix UI, lucide-react |
| Base de datos | PostgreSQL (`@vercel/postgres`) |
| Autenticación | NextAuth.js (Credentials, Google, GitHub), contraseñas con bcrypt |
| Imágenes | Cloudinary |
| Email | Resend |
| Diseño | Figma (UI/UX) y modelo E/R |

## Modelo de datos

Tablas principales (ver [scripts/seed.js](scripts/seed.js)): `usuarios`, `productos`, `fotos`, `sabores`, `pedidos` y `pedidos_productos`.

## Estructura

```
src/
├── app/            # Rutas (App Router): home, productos, carrito, login, perfil, admin, API de auth
├── components/     # Componentes de UI (Navbar, Product, Cart, Dashboard...)
├── data/           # Consultas a BD (data.js) y Server Actions (actions.js)
├── hooks/          # useCart, useConfirm
└── assets/         # Iconos e imágenes
scripts/seed.js     # Creación de tablas
```

## Puesta en marcha

Requisitos: Node.js 18+ y una base de datos PostgreSQL (p. ej. Vercel Postgres).

```bash
git clone <url-del-repo>
cd Zeno-Nutrition
npm install
```

Crea un archivo `.env` en la raíz:

```env
# Base de datos (Vercel Postgres)
POSTGRES_URL=
# NextAuth
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_ID=
GITHUB_SECRET=
# Cloudinary
CLOUDINARY_CLOUDNAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
# Email
RESEND_API_KEY=
```

Crea las tablas y arranca el servidor:

```bash
npm run seed
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servir el build |
| `npm run lint` | Linter |
| `npm run seed` | Crea las tablas en la base de datos |

## Licencia

Consulta [LICENSE.md](LICENSE.md).
