"use client"
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CredentialsForm() {
  const [error, setError] = useState(false)

  // TODO: FIXME, check if the email and password are right
  // TODO: and validate them
  async function handleSumbit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const res = await signIn("credentials", {
      name: data.get("name"),
      password: data.get("password"),
      redirect: false,
    });

    // Handle incorrect login
    if(res.status === 401) setError(res.error)

  }

  return (
    <div className="w-full flex flex-col justify-center items-center gap-6">
      <form onSubmit={handleSumbit}
      className="flex flex-col justify-center items-center w-full gap-6">
        <input type="name" name="name" 
        placeholder="Usuario"
        required
        className="border-[#D9D9D9] border-2 p-3 w-full rounded-lg" />
        <input type="password" name="password" placeholder="Contraseña"
        required
        className="border-[#D9D9D9] border-2 p-3 w-full rounded-lg" />
        {
          error &&
          <p className="text-red-500">{error}</p>
        }
        <input type="submit" value="Login"
        className="bg-[#D94A4A] p-3 w-full rounded-lg text-white font-bold
        cursor-pointer hover:bg-[#c04040] ease-in-out duration-300" />  
      </form>
      <p className="">Solo para Admins</p>
      <div className="flex justify-between items-center gap-6">
        <a href="/login/restaurar/password" className="text-blue-600">Cambiar contraseña</a>
        <a href="/login/restaurar/email" className="text-blue-600">Cambiar email</a>
      </div>
    </div>
  )
}