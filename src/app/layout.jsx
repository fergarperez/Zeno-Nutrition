import "./globals.css";
import Navbar from "@/components/Navbar";
import Providers from "./Providers";
import { CartProvider } from "@/components/CartContext";
import { ConfirmProvider } from "@/components/ConfirmContext";

export const metadata = {
  title: "Zeno Nutrition",
  description: "Página web, destinada a la venta de productos alimenticios, suplementos y nutrición deportiva",
  author: "Fernando Garfella Perez"
};


export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head><script defer src="https://cloud.umami.is/script.js" data-website-id="fdad79f9-301f-4d2c-a6f8-bae5f6c6a3bb"></script></head>
      <body className="w-full text-neutral-900 bg-neutral-50 antialiased">
        <Providers>
          <CartProvider>
            <ConfirmProvider>
              <Navbar />
              {children}
            </ConfirmProvider>
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
