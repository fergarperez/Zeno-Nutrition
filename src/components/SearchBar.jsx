import { useState, useEffect, useCallback } from "react"
import { debounce } from "@/utils/debouncer";
import { getProducts, getProductsByInput } from "@/data/data";
import SearchProduct from "./SearchProdcut";
import { useConfirm } from "@/hooks/useConfirm";

export default function SearchBar() {
  const [search, setSearch] = useState("");
  const [products, setProdcuts] = useState([]);
  const [isVisible, setIsVisible] = useState(false)

  const debouncedSearch = useCallback(debounce( async (query) => {
    if(query === "") {
      setProdcuts(await getProducts());
    } else {
      setProdcuts(await getProductsByInput(query))
    }
  }, 200), []);

  

  function handleChange(e) {
    e.preventDefault();
    setSearch(e.target.value)
    debouncedSearch(search)
  }

  return (
    <dialog id="my_modal_3" className="modal w-full">
      <div className="modal-box bg-white">
        <div className="flex flex-row items-center justify-between">
          <h3 className="font-bold text-lg">Busca un producto</h3>
          <form method="dialog">
            <button className="btn btn-lg btn-circle btn-ghost w-6 h-6">✕</button>
          </form>
        </div>
        <input type="text" className="input border-black w-full" 
        onChange={handleChange} value={search}/>
        <ul>
          {
            products.map(product => {
              return (
                <li key={product.id}>
                  <SearchProduct product={product} setIsVisible={setIsVisible}/>
                </li>
              )
            })
          }
        </ul>
      </div>
      {
        isVisible && 
        (
          <div className="absolute bottom-3 right-3 sm:bottom-3 sm:right-5
          border-[3px] border-green-500 bg-emerald-400 p-2 rounded-xl font-bold">
            <span>Se ha añadido el producto</span>
          </div>
        )
      }
    </dialog>
  )
}