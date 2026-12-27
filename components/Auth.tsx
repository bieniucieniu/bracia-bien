"use client"
import { signIn, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"

export default function AuthButton({ signed }: { signed?: boolean }) {
  return (
    <Button onClick={() => (signed ? signOut() : signIn())}>
      {signed ? "Sign out" : "Sign in"}
    </Button>
  )
}
