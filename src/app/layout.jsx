import "./globals.css";
import { Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";
import Providers from "./Providers";

export const metadata = {
  title: "Zeno Nutrtion",
  description: "Description",
  author: "Fernando Garfella Perez"
};

const poppins = Poppins({subsets: ["latin"], weight: ["400", "700"]});

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={poppins.className + "max-w-max"}>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
