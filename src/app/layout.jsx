import "./globals.css";
import { Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Zeno Nutrtion",
  description: "Description",
  author: "Fernando Garfella Perez"
};

const poppins = Poppins({subsets: ["latin"], weight: ["400", "700"]});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
