"use client"

import { useState, useCallback } from "react"
import type { DropResult, DragStart } from "@hello-pangea/dnd"
import { Plus, Kanban } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useBoardStore } from "@/store/use-board-store"
import { ListColumn } from "@/components/list-column"
import { DndProvider } from "@/components/dnd-provider"

export function BoardView() {
  const boards = useBoardStore((s) => s.boards)
  const lists = useBoardStore((s) => s.lists)
  const selectedBoardId = useBoardStore((s) => s.selectedBoardId)
  const moveTask = useBoardStore((s) => s.moveTask)
  const reorderList = useBoardStore((s) => s.reorderList)
  const addList = useBoardStore((s) => s.addList)
  const [isAddingList, setIsAddingList] = useState(false)
  const [newListTitle, setNewListTitle] = useState("")
  const [activeDroppableId, setActiveDroppableId] = useState<string | null>(null)

  const selectedBoard = boards.find((b) => b.id === selectedBoardId)
  const boardLists = lists.filter((l) => l.boardId === selectedBoardId)

  const handleDragStart = useCallback((start: DragStart) => {
    setActiveDroppableId(start.source.droppableId)
  }, [])

  const handleDragEnd = useCallback(
    (result: DropResult) => {
      setActiveDroppableId(null)

      const { source, destination, type } = result

      // Dropped outside any droppable
      if (!destination) return

      // Dropped in the same position
      if (
        source.droppableId === destination.droppableId &&
        source.index === destination.index
      )
        return

      // Handle list reordering
      if (type === "LIST") {
        reorderList(source.index, destination.index)
        return
      }

      // Handle task movement between lists (or reorder within same list)
      moveTask(
        source.droppableId,
        destination.droppableId,
        source.index,
        destination.index
      )
    },
    [moveTask, reorderList]
  )

  function handleAddList() {
    if (newListTitle.trim()) {
      addList(newListTitle.trim())
      setNewListTitle("")
      setIsAddingList(false)
    }
  }

  if (!selectedBoard) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-muted-foreground">
        <Kanban className="h-12 w-12" />
        <p className="text-lg font-medium text-center">
          Select a board to get started
        </p>
        <p className="text-sm text-center px-4">
          Choose a board from the sidebar or create a new one
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex items-center gap-3 border-b border-border px-4 py-3 sm:px-6">
        <h2 className="text-lg font-semibold text-foreground text-balance">
          {selectedBoard.title}
        </h2>
        <span className="text-sm text-muted-foreground">
          {boardLists.length} {boardLists.length === 1 ? "list" : "lists"}
        </span>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden p-4 sm:p-6">
        <DndProvider
          onDragEnd={handleDragEnd}
          onDragStart={handleDragStart}
          fallback={
            <div className="flex gap-4 h-full items-start">
              {boardLists.map((list) => (
                <ListColumn key={list.id} list={list} index={0} dndDisabled />
              ))}
            </div>
          }
        >
          <div className="flex gap-4 h-full items-start">
            {boardLists.map((list, index) => (
              <ListColumn
                key={list.id}
                list={list}
                index={index}
                isDropTarget={
                  activeDroppableId !== null &&
                  activeDroppableId !== list.id
                }
              />
            ))}

            {/* Add List */}
            <div className="w-64 sm:w-72 shrink-0">
              {isAddingList ? (
                <div className="flex flex-col gap-2 rounded-xl border border-border bg-secondary/50 p-3">
                  <Input
                    value={newListTitle}
                    onChange={(e) => setNewListTitle(e.target.value)}
                    placeholder="List name"
                    className="text-sm"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleAddList()
                      if (e.key === "Escape") {
                        setIsAddingList(false)
                        setNewListTitle("")
                      }
                    }}
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleAddList}>
                      Add List
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setIsAddingList(false)
                        setNewListTitle("")
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2 border-dashed text-muted-foreground hover:text-foreground"
                  onClick={() => setIsAddingList(true)}
                >
                  <Plus className="h-4 w-4" />
                  Add List
                </Button>
              )}
            </div>
          </div>
        </DndProvider>
      </div>
    </div>
  )
}
