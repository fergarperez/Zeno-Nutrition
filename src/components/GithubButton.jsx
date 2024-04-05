"use client"
import { useSession, signIn, signOut } from "next-auth/react"


export default function GithubButton() {
  const { data: session } = useSession();
  if (session) {
    return (
      <>
        <p>Signed in as {session.user.email}</p>
        <button onClick={() => signOut()}>Sign out</button>
      </>
    )
  }
  return (
    <>
      <p>No signed</p>
      <button onClick={() => signIn()}>Sign in</button>
    </>
  )
}