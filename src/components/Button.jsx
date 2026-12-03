import ArrowRight from "@/assets/icons/ArrowRight";

export default function Button({text, href, className}) {
  return (
    <a href={`/${href}`} className={`w-full flex items-center justify-center rounded-3xl bg-black
    bg-opacity-80 text-white mt-7 py-3 gap-4 transition hover:bg-opacity-100 active:scale-[0.98] ${className}`}>
      <p className="font-bold text-[18px]">{text}</p>
      <ArrowRight />
    </a>
  )
}