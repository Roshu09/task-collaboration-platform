"use client"

import { Draggable } from "@hello-pangea/dnd"
import { GripVertical, Trash2 } from "lucide-react"
import { useBoardStore } from "@/store/use-board-store"
import type { Task } from "@/store/use-board-store"

interface TaskCardProps {
  task: Task
  index: number
}

export function TaskCard({ task, index }: TaskCardProps) {
  const deleteTask = useBoardStore((s) => s.deleteTask)

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          style={{
            ...provided.draggableProps.style,
            // Prevent the card from being cut off during drag
            ...(snapshot.isDragging
              ? { transform: provided.draggableProps.style?.transform }
              : {}),
          }}
          className={`group flex items-start gap-2 rounded-lg border bg-card p-3 transition-all duration-150 select-none ${
            snapshot.isDragging
              ? "shadow-lg border-primary/50 ring-2 ring-primary/20 rotate-[1.5deg] scale-[1.02] z-50"
              : "border-border shadow-sm hover:shadow-md hover:border-border/80"
          }`}
        >
          <div
            {...provided.dragHandleProps}
            className="mt-0.5 shrink-0 cursor-grab active:cursor-grabbing text-muted-foreground/40 hover:text-muted-foreground touch-manipulation"
            aria-label="Drag to reorder"
          >
            <GripVertical className="h-4 w-4" />
          </div>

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

          <button
            onClick={(e) => {
              e.stopPropagation()
              deleteTask(task.id)
            }}
            className="shrink-0 rounded p-0.5 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            aria-label={`Delete task: ${task.title}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </Draggable>
  )
}
