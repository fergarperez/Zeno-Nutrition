import "./globals.css";
import Navbar from "@/components/Navbar";
import Providers from "./Providers";

export const metadata = {
  title: "Zeno Nutrtion",
  description: "Description",
  author: "Fernando Garfella Perez"
};


export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="w-full">
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
