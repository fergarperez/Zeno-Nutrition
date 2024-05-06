import Image from "next/image"

export default function BuyProduct({product}) {
  return (
    <section
    className="p-3 w-full">
      <div className="flex justify-between items-center gap-5 self-start">
        <Image
        className="object-contain w-24 h-24 min-[450px]:w-40 min-[450px]:h-40"
        src={product.imagen.src}
        width={150}
        height={150}
        alt={product.nombre}/>
        
        <div className="flex flex-col justify-center items-start w-full">
          <p className="font-bold">{product.nombre}</p>
          <p className="text-black opacity-60 font-bold">{product.categoria}</p>
          <p>Cantidad: {product.cantidad}</p>
          <p className="text-base ">{`${product.precio}€ x ${product.cantidad} = ${product.precio * product.cantidad}€`}</p>
        </div>
      </div>
      
    </ section>
  )
}