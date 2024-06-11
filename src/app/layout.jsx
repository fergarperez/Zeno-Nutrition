import "./globals.css";
import Navbar from "@/components/Navbar";
import Providers from "./Providers";
import { CartProvider } from "@/components/CartContext";
import { ConfirmProvider } from "@/components/ConfirmContext";

export const metadata = {
  title: "Zeno Nutrtion",
  description: "Description",
  author: "Fernando Garfella Perez"
};


export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="w-full text-black">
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
