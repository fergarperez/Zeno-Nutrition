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
    <div className="flex flex-col justify-center items-center p-2 mx-6   mt-12 gap-6 border-indigo-600">
      <CredentialsForm />
      <hr className="bg-[#8C8C87] border-[1px] w-full"/>
      <GithubButton />
      <GoogleButton />
    </div>
  )
}