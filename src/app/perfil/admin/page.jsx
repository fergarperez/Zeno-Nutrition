"use client"
import Image from "next/image"
import Link from "next/link"
import AddIcon from "@/assets/icons/add-icon.svg"
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";

function Dashboard() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  // Aqui haría un fetch de los productos y lo mappearía en el section
  let filter = searchParams.get("filter");
  filter = filter ? filter : "Productos";

  function handleClick(e) {
    const params = new URLSearchParams(searchParams);
    const elem = e.target;
    Array.from(elem.parentElement.children).forEach(item => {
      if(item.textContent === elem.textContent) {
        item.className += " border-[#A4A4A4] border-2 drop-shadow-2xl";
      } else {
        item.className = "bg-[#D9D9D9] px-4 py-1 rounded-[20px] font-normal";
      }
    })
    
    const data = elem.textContent;
    if(data) {
      params.set("filter", data);
    } else {
      params.delete("filter");
    }

    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
      <main>
        <nav>
          <ul className="flex justify-around items-center p-3
          font-semibold text-base">
            <li className="bg-[#D9D9D9] px-4 py-1 rounded-[20px] font-normal
            border-[#A4A4A4] border-2 drop-shadow-2xl"
            onClick={handleClick}>Productos</li>
            <li className="bg-[#D9D9D9] px-4 py-1 rounded-[20px] font-normal"
            onClick={handleClick}>Usuarios</li>
            <li className="bg-[#D9D9D9] px-4 py-1 rounded-[20px] font-normal"
            onClick={handleClick}>Facturas</li>
          </ul>
        </nav>
        <section className="mx-6 mt-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-[500]">{filter}</h1>
            <Link href={`/perfil/admin/${filter.toLowerCase()}/create`}>
              <Image src={AddIcon} width={24} height={24} alt="Mathematic plus Icon"
              className="bg-[#D9D9D9] rounded-md"/>
            </Link>
          </div>
          <section>

          </section>
        </section>
      </main>
  )
}

export default function DashboardView() {
  return (
    <Suspense>
      <Dashboard />
    </Suspense>
  )
}