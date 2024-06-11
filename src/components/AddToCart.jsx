export default function AddToCart() {
  return (
    <article className="absolute top-full mt-3 z-[999] left-1/2 -translate-x-1/2
    border-[3px] border-green-500 bg-emerald-400 p-2 rounded-xl w-5/6
    flex justify-between items-center animate-fadeIn min-[450px]:max-w-[350px]">
      <p className="text-xl font-bold">Se ha añadido el producto</p>
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  strokeWidth="2"  strokeLinecap="round"  strokeLinejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-check border-[3px] border-green-900 rounded-full"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 12l5 5l10 -10" /></svg>
    </article>
  )
}