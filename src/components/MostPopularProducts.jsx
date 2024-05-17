"use client"
import Producto from "./Product";
import { useRef, useState } from "react";

export default function MostPopularProducts({mostPopularProducts}) {
  const container = useRef();
  const [activeIndex, setActiveIndex] = useState(0);

  // this func is made by chatGPT
  function handleScroll() {
    if (!container.current) return;
  
    const scrollPosition = container.current.scrollLeft;
    const containerWidth = container.current.offsetWidth;
    const productWidth = 400 / 1.1; // Assuming each product has a width of 400 pixels
  
    let currentIndex;
  
    // Calculate the total width of the scrollable content
    const scrollableWidth = container.current.scrollWidth - containerWidth;
  
    // Calculate the maximum scroll position to be at the end
    const maxScrollPosition = scrollableWidth;
  
    // Check if scroll position is at the very end of the container
    if (scrollPosition >= maxScrollPosition) {
      // If at the end, set the current index to the last index
      currentIndex = mostPopularProducts.length - 1;
    } else {
      // Calculate the current index based on scroll position and product width
      currentIndex = Math.floor(scrollPosition / productWidth);
    }
  
    setActiveIndex(currentIndex);
  }

  return (
    <section>
      <section className="flex overflow-x-auto w-full snap-mandatory snap-x
            min-[450px]:grid min-[450px]:items-center min-[450px]:justify-items-center  
            min-[450px]:overflow-hidden min-[450px]:text-sm
            min-[450px]:gap-6 productos"
            ref={container}
            onScroll={handleScroll}>

            {mostPopularProducts.slice(0,5).map(prod => {
                    return <Producto
                    key={prod.id}
                    product={prod} />
            })}

          </section>
          <ul className="flex justify-center items-center gap-2 mt-6 mb-12 min-[450px]:hidden">
          {
            mostPopularProducts.slice(0,5).map((prod, i) => {
              return <li key={i} className={`w-6 h-6 bg-sky-400 rounded-full ${i === activeIndex ? "scale-125 border-2 border-blue-800" : ""}`}></li>
            })
          }
        </ul>
    </section>
    
  )
}