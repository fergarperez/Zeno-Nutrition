import { useRouter } from "next/navigation"

export default function RouterBack() {
  const router = useRouter();

  return (
    <button className="flex justify-between items-center gap-2 py-3 px-2
    font-bold rounded-2xl hover:underline"
    onClick={() => {
      router.back();
    }}>
      <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  strokeWidth="2.5"  strokeLinecap="round"  strokeLinejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-arrow-left"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 12l14 0" /><path d="M5 12l6 6" /><path d="M5 12l6 -6" /></svg>
      <p>Volver</p>
    </button>
  )
}