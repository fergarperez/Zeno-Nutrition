import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Zeno Nutrtion",
  description: "Description",
  author: "Fernando Garfella Perez"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
