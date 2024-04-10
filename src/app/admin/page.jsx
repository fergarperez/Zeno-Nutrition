/*"use client"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const {data: session} = useSession();
  const router = useRouter();

  if(session && session?.user?.rol === "admin") {
    return (
      <main>
        <nav>
          <ul>
            <li>Productos</li>
            <li>Usuarios</li>
            <li>Promociones</li>  
            <li>Facturas</li>
          </ul>
        </nav>
      </main>
    )
  } else {
    router.push("/");
  }
  
}
*/