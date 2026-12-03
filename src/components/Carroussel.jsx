"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Carroussel({ productosBanner }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = productosBanner.length

  const prev = () => setIndex(i => (i - 1 + total) % total)
  const next = () => setIndex(i => (i + 1) % total)

  // Autoplay, se detiene al pasar el ratón o enfocar el carrusel
  useEffect(() => {
    if (paused || total < 2) return
    const timer = setInterval(() => setIndex(i => (i + 1) % total), 6000)
    return () => clearInterval(timer)
  }, [paused, total])

  return (
    <section
      className="relative w-full overflow-hidden bg-neutral-200 group"
      aria-roledescription="carousel"
      aria-label="Nuestras novedades"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative h-[320px] min-[450px]:h-[400px] min-[600px]:h-[470px]">
        {productosBanner.map((item, i) => (
          <Image
            key={item.id}
            src={item.image}
            alt={item.title}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== index}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 pb-12 min-[600px]:p-10 min-[600px]:pb-14
      text-white max-w-[1100px] mx-auto">
        <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
          Nuestras novedades
        </p>
        <h2 className="mt-1 text-2xl font-extrabold leading-tight drop-shadow
        min-[600px]:text-4xl max-w-md">
          Nutrición que se nota en tu día a día
        </h2>
        <Link
          href="/productos"
          className="inline-block mt-4 rounded-full bg-white text-black px-5 py-2
          text-sm font-bold transition hover:bg-[#A0BBF2] active:scale-95"
        >
          Descubrir productos →
        </Link>
      </div>

      {total > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full
            bg-white/80 backdrop-blur text-xl shadow transition hover:bg-white
            opacity-100 min-[900px]:opacity-0 min-[900px]:group-hover:opacity-100"
          >
            ←
          </button>
          <button
            onClick={next}
            aria-label="Siguiente"
            className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full
            bg-white/80 backdrop-blur text-xl shadow transition hover:bg-white
            opacity-100 min-[900px]:opacity-0 min-[900px]:group-hover:opacity-100"
          >
            →
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {productosBanner.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setIndex(i)}
                aria-label={`Ir a la diapositiva ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
