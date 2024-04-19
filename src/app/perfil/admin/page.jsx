"use server"
import { Suspense } from "react"
import Dashboard from "@/components/Dashboard"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation";

export default async function DashboardView() {

  const session = await getServerSession();

  if(session?.user?.name !== "admin" || !session) {
    redirect("/")
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Dashboard/>
    </Suspense>
  )
}