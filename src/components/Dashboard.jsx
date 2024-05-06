  "use client"
  import Image from "next/image"
  import Link from "next/link"
  import AddIcon from "@/assets/icons/add-icon.svg"
  import { useSearchParams, usePathname, useRouter } from "next/navigation";
  import ProductAdmin from "./ProductAdmin";
  import { getProducts, getCloudinaryImage } from "@/data/data";
  import { useState, useEffect } from "react";


  export default function Dashboard() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const [productos, setProductos] = useState([]);

    let filter = searchParams.get("filter");
    filter = filter ? filter : "Productos";

    useEffect(() => {
      async function fetchDataAndCloudinaryImages() {
        if(filter === "Productos") {
          try {
            const prod = await getProducts();
            setProductos(prod); // Update state with products containing Cloudinary images
          } catch (error) {
            console.error('Error fetching data and Cloudinary images:', error);
          }
        }
      }

      fetchDataAndCloudinaryImages();
    }, [filter]);

    // Verificar que todos los productos tienen image, sino hacer un forced render

    // Render UI using productos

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
        <main className="min-[450px]:max-w-[1100px] min-[450px]:mx-auto">
          <nav>
            <ul className="flex justify-around items-center p-3
            font-semibold text-base">
              <li className="bg-[#D9D9D9] px-4 py-1 rounded-[20px] font-normal
              border-[#A4A4A4] border-2 drop-shadow-2xl hover:cursor-pointer"
              onClick={handleClick}>Productos</li>
              <li className="bg-[#D9D9D9] px-4 py-1 rounded-[20px] font-normal
              hover:cursor-pointer"
              onClick={handleClick}>Usuarios</li>
              <li className="bg-[#D9D9D9] px-4 py-1 rounded-[20px] font-normal
              hover:cursor-pointer"
              onClick={handleClick}>Facturas</li>
            </ul>
          </nav>
          <section className="mx-6 mt-8">
            <div className="flex justify-between items-center min-[450px]:mb-6">
              <h1 className="text-2xl font-[500]">{filter}</h1>
              <Link href={`/perfil/admin/${filter.toLowerCase()}/create`}>
                <Image src={AddIcon} width={24} height={24} alt="Mathematic plus Icon"
                className="bg-[#D9D9D9] rounded-md"/>
              </Link>
            </div>
            <section className="flex flex-col gap-6 justify-center items-center productos
            min-[450px]:grid min-[450px]:items-center min-[450px]:justify-items-center  
            min-[450px]:overflow-hidden min-[450px]:text-sm
            min-[450px]:gap-6">
              {
                filter === "Productos" &&
                productos.map(producto => {
                  return (
                    <ProductAdmin
                    id={producto.id}
                    filter={filter}
                    key={producto.id}
                    title={producto.nombre}
                    category={producto.categoria}
                    price={producto.precio}
                    imagen={producto.imagen} />
                  )
                })
              }
            </section>
          </section>
        </main>
    )
  }