import ProductosHeader from "@/components/ProductosHeader";
import { getCategories, getProdcutsInOffer, getProducts, getProductsByCategory } from "@/data/data";
import Producto from "@/components/Product";

export default async function Page({params}) {
  let slug = params.slug;
  slug = slug.includes("-") ? slug.replaceAll("-", " ") : slug;
  slug = slug.split("").map((char, i, slug) => {
    if(i === 0 || slug[i-1] === " " || char[i-1] === "") {
      return char.toUpperCase();
    }
    return char;
  }).join("")

  const categories = await getCategories();
  const category = categories.find(category => {
    const categoria = category.categoria.localeCompare(slug, 'en', { sensitivity: 'base' });

    if(categoria === 0) {
      return category.categoria
    }
  });

  // !FIXME, need to create this func in data.js
  // This piece of code, what does is depending in what the productos/[slug] is
  // we get different prodcuts
  const products = category ? await getProductsByCategory(category.categoria) :
  slug === "Nuevos Productos" ? await getProducts() :
  slug === "Productos Mas Top" ? await getProducts() :
  slug === "Ofertas especiales" ? await getProdcutsInOffer() : null;

  return (
    <main >
      <ProductosHeader productos={products} />
      <section className="flex flex-col justify-between items-center max-w-full
      min-[450px]:grid min-[450px]:items-center min-[450px]:justify-items-center  
      min-[450px]:text-sm min-[450px]:gap-6 productos
      min-[450px]:max-w-[900px] min-[450px]:mx-auto">
          {
            products.map(prod => {
              return (
                  <Producto
                  key={prod.id}
                  product={prod}/>
              )
            })
          }
        </section>
    </main>
  )
}