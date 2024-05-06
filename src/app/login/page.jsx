"use client"
import CredentialsForm from "@/components/CredentialsForm"
import GithubButton from "@/components/GithubButton"
import GoogleButton from "@/components/GoogleButton";
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation";

export default function Login() {
  const {data: session} = useSession();
  const router = useRouter();

  if(session) {
    router.push("/")
  }

  return (
    <div className="flex flex-col justify-center items-center p-2 mx-6 mt-12 gap-6 border-indigo-600
    min-[450px]:max-w-[700px] min-[450px]:mx-auto">
      <h1 className="font-semibold text-4xl self-start mb-6">Login</h1>
      <CredentialsForm />
      <hr className="bg-[#8C8C87] border-[1px] w-full"/>
      <div className="flex flex-col
      min-[450px]:flex-row w-full gap-6">
        <GithubButton />
        <GoogleButton />
      </div>
    </div>
  )
}