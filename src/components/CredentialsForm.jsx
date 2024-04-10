"use client"
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { checkLogin } from "@/data/data";

export default function CredentialsForm() {
  const router = useRouter();

  // TODO: FIXME, check if the email and password are right
  // TODO: and validate them
  async function handleSumbit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const res = await checkLogin();
    console.log(res)


    const signInResponse = await signIn("credentials", {
      email: data.get("name"),
      password: data.get("password"),
      redirect: false,
    });

    if(signInResponse && !signInResponse.error) {
      router.push("/")
    } else {
      console.log("Error:" + signInResponse);
    }

  }

  return (
    <div className="w-full flex flex-col justify-center items-center gap-6">
      <form onSubmit={handleSumbit}
      className="flex flex-col justify-center items-center w-full gap-6">
        <input type="name" name="name" 
        placeholder="Usuario"
        required
        className="border-[#D9D9D9] border-2 p-3 w-full rounded-lg" />
        <input type="password" name="password" placeholder="Password"
        required
        className="border-[#D9D9D9] border-2 p-3 w-full rounded-lg" />
        <input type="submit" value="Log in"
        className="bg-[#D94A4A] p-3 w-full rounded-lg text-white font-bold" />  
      </form>
      <p className="text-sm">Just for admin</p>
    </div>
  )
}