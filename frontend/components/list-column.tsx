"use client"

import { useState } from "react"
import { Droppable } from "@hello-pangea/dnd"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useBoardStore } from "@/store/use-board-store"
import { TaskCard } from "@/components/task-card"
import { AddTaskModal } from "@/components/add-task-modal"
import type { List } from "@/store/use-board-store"

interface ListColumnProps {
  list: List
  index: number
  isDropTarget?: boolean
  dndDisabled?: boolean
}

export function ListColumn({ list, isDropTarget, dndDisabled }: ListColumnProps) {
  const tasks = useBoardStore((s) => s.tasks)
  const [showModal, setShowModal] = useState(false)

  const listTasks = list.taskIds
    .map((id) => tasks.find((t) => t.id === id))
    .filter(Boolean) as typeof tasks

  return (
    <div
      className={`flex w-64 sm:w-72 shrink-0 flex-col rounded-xl bg-secondary/50 border max-h-[calc(100vh-10rem)] transition-colors duration-200 ${
        isDropTarget ? "border-primary/30" : "border-border"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-foreground">
            {list.title}
          </h3>
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-xs font-medium text-muted-foreground">
            {listTasks.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-foreground"
          onClick={() => setShowModal(true)}
          aria-label={`Add task to ${list.title}`}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {dndDisabled ? (
        <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-3 min-h-[60px] rounded-b-xl">
          {listTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-start gap-2 rounded-lg border border-border bg-card p-3 shadow-sm"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-card-foreground leading-relaxed">
                  {task.title}
                </p>
                {task.description && (
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {task.description}
                  </p>
                )}
              </div>
            </div>
          ))}
          {listTasks.length === 0 && (
            <p className="py-4 text-center text-xs text-muted-foreground/60">
              Drop tasks here
            </p>
          )}
        </div>
      ) : (
        <Droppable droppableId={list.id} type="TASK">
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-3 min-h-[60px] rounded-b-xl transition-colors duration-200 ${
                snapshot.isDraggingOver ? "bg-primary/[0.06]" : ""
              }`}
            >
              {listTasks.map((task, idx) => (
                <TaskCard key={task.id} task={task} index={idx} />
              ))}
              {provided.placeholder}

              {listTasks.length === 0 && !snapshot.isDraggingOver && (
                <p className="py-4 text-center text-xs text-muted-foreground/60">
                  Drop tasks here
                </p>
              )}
            </div>
          )}
        </Droppable>
      )}

      <AddTaskModal
        listId={list.id}
        open={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  )
}
