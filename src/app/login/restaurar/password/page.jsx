"use client"
import { changePassword } from "@/data/actions";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Password() {
  const [error, setError] = useState(false)
  const router = useRouter()

  async function handleSumbit(e) {
    e.preventDefault();

    // Get the form element from the event
    const form = e.target;

    // Create a FormData object from the form
    const formData = new FormData(form);

    const res = await changePassword(formData)

    if(res.status === 401) {
      setError(res.error)
    } else if(res.status === 200) {
      router.push("/login")
    }
  }

  return (
    <section className="flex flex-col justify-center items-center p-2 mx-6 mt-12 gap-6
    min-[450px]:max-w-[700px] min-[450px]:mx-auto">
      <h1 className="font-semibold text-4xl self-start mb-6">Cambiar contraseña</h1>
      <form onSubmit={handleSumbit}
      className="flex flex-col gap-6 w-full justify-center items-center">
        <input type="name" name="name" 
        placeholder="Usuario"
        required
        className="border-[#D9D9D9] border-2 p-3 w-full rounded-lg" />

        <input type="password" name="password" placeholder="Contraseña actual"
        required
        className="border-[#D9D9D9] border-2 p-3 w-full rounded-lg" />

        <input type="password" name="newPassword" placeholder="Contraseña nueva"
        required
        className="border-[#D9D9D9] border-2 p-3 w-full rounded-lg" />

        {
          error &&
          <p className="text-red-500">{error}</p>
        }
        
        <input type="submit" value="Cambiar contraseña"
        className="bg-[#D94A4A] p-3 w-full rounded-lg text-white font-bold" />
      </form>
    </section>
  )
}