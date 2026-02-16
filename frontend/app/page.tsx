"use client"

import { useBoardStore } from "@/store/use-board-store"
import { LoginForm } from "@/components/login-form"
import { Dashboard } from "@/components/dashboard"

export default function Page() {
  const isAuthenticated = useBoardStore((s) => s.isAuthenticated)

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return <Dashboard />
}
