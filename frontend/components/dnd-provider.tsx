"use client"

import { useEffect, useState } from "react"
import {
  DragDropContext,
  type OnDragEndResponder,
  type OnDragStartResponder,
} from "@hello-pangea/dnd"

interface DndProviderProps {
  onDragEnd: OnDragEndResponder
  onDragStart?: OnDragStartResponder
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function DndProvider({
  onDragEnd,
  onDragStart,
  children,
  fallback,
}: DndProviderProps) {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const animation = requestAnimationFrame(() => setEnabled(true))
    return () => {
      cancelAnimationFrame(animation)
      setEnabled(false)
    }
  }, [])

  if (!enabled) {
    return <>{fallback ?? null}</>
  }

  return (
    <DragDropContext onDragEnd={onDragEnd} onDragStart={onDragStart}>
      {children}
    </DragDropContext>
  )
}
