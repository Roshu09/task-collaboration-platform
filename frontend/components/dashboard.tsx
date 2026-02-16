"use client"

import { useState, useEffect } from "react"
import { Toaster } from "sonner"
import { Navbar } from "@/components/navbar"
import { Sidebar } from "@/components/sidebar"
import { BoardView } from "@/components/board-view"
import { useSocketSync } from "@/hooks/use-socket-sync"
import { useBoardStore } from "@/store/use-board-store"

export function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const initialize = useBoardStore((s) => s.initialize)

  // 🔹 Restore auth from localStorage (client only)
  useEffect(() => {
    const user = localStorage.getItem("user")
    if (user) {
      useBoardStore.setState({
        isAuthenticated: true,
        user: JSON.parse(user),
      })
    }
  }, [])

  // 🔹 Load boards + tasks from backend
  useEffect(() => {
    initialize()
  }, [initialize])

  // Connect to socket and sync remote events into the store
  useSocketSync()

  return (
    <div className="flex h-screen flex-col bg-background">
      <Navbar onToggleSidebar={() => setSidebarOpen((v) => !v)} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex flex-1 overflow-hidden">
          <BoardView />
        </main>
      </div>
      <Toaster position="bottom-right" richColors closeButton />
    </div>
  )
}
