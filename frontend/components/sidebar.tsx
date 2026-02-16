"use client"

import { useState } from "react"
import { Plus, Kanban, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useBoardStore } from "@/store/use-board-store"
import { cn } from "@/lib/utils"

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const boards = useBoardStore((s) => s.boards)
  const selectedBoardId = useBoardStore((s) => s.selectedBoardId)
  const selectBoard = useBoardStore((s) => s.selectBoard)
  const addBoard = useBoardStore((s) => s.addBoard)
  const [isAdding, setIsAdding] = useState(false)
  const [newTitle, setNewTitle] = useState("")

  function handleAdd() {
    if (newTitle.trim()) {
      addBoard(newTitle.trim())
      setNewTitle("")
      setIsAdding(false)
    }
  }

  function handleSelect(boardId: string) {
    selectBoard(boardId)
    onClose()
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          <h2 className="text-sm font-semibold text-foreground">Boards</h2>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              onClick={() => setIsAdding(true)}
              aria-label="Add board"
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground lg:hidden"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-2" aria-label="Board list">
          <ul className="flex flex-col gap-1">
            {boards.map((board) => (
              <li key={board.id}>
                <button
                  onClick={() => handleSelect(board.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                    selectedBoardId === board.id
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-accent"
                  )}
                >
                  <Kanban className="h-4 w-4 shrink-0" />
                  <span className="truncate">{board.title}</span>
                </button>
              </li>
            ))}
          </ul>

          {isAdding && (
            <div className="mt-2 flex gap-1 px-1">
              <Input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Board name"
                className="h-8 text-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAdd()
                  if (e.key === "Escape") {
                    setIsAdding(false)
                    setNewTitle("")
                  }
                }}
                autoFocus
              />
              <Button size="sm" className="h-8 px-2" onClick={handleAdd}>
                Add
              </Button>
            </div>
          )}
        </nav>
      </aside>
    </>
  )
}
