"use client"

import { useEffect } from "react"
import { useBoardStore } from "@/store/use-board-store"
import {
  connectSocket,
  disconnectSocket,
  joinBoard,
  leaveBoard,
  onTaskCreated,
  onTaskUpdated,
  onTaskDeleted,
  onTaskMoved,
  onListCreated,
  onListReordered,
  onBoardCreated,
} from "@/services/socket"

/**
 * Connects to the socket server when the user is authenticated,
 * joins the currently selected board room, and registers listeners
 * that apply remote changes to the Zustand store.
 */
export function useSocketSync() {
  const isAuthenticated = useBoardStore((s) => s.isAuthenticated)
  const selectedBoardId = useBoardStore((s) => s.selectedBoardId)

  const _remoteAddTask = useBoardStore((s) => s._remoteAddTask)
  const _remoteUpdateTask = useBoardStore((s) => s._remoteUpdateTask)
  const _remoteDeleteTask = useBoardStore((s) => s._remoteDeleteTask)
  const _remoteMoveTask = useBoardStore((s) => s._remoteMoveTask)
  const _remoteAddList = useBoardStore((s) => s._remoteAddList)
  const _remoteReorderList = useBoardStore((s) => s._remoteReorderList)
  const _remoteAddBoard = useBoardStore((s) => s._remoteAddBoard)

  // Connect / disconnect based on auth
  useEffect(() => {
    if (isAuthenticated) {
      connectSocket()
    } else {
      disconnectSocket()
    }
    return () => disconnectSocket()
  }, [isAuthenticated])

  // Join / leave board rooms
  useEffect(() => {
    if (!isAuthenticated || !selectedBoardId) return
    joinBoard(selectedBoardId)
    return () => leaveBoard(selectedBoardId)
  }, [isAuthenticated, selectedBoardId])

  // Register event listeners
  useEffect(() => {
    if (!isAuthenticated) return

    const unsubs = [
      onTaskCreated((data) =>
        _remoteAddTask({
          id: data.id,
          title: data.title,
          description: data.description,
          listId: data.listId,
        })
      ),
      onTaskUpdated((data) =>
        _remoteUpdateTask(data.id, {
          title: data.title,
          description: data.description,
        })
      ),
      onTaskDeleted((data) =>
        _remoteDeleteTask(data.taskId, data.listId)
      ),
      onTaskMoved((data) =>
        _remoteMoveTask(
          data.taskId,
          data.sourceListId,
          data.destListId,
          data.sourceIndex,
          data.destIndex
        )
      ),
      onListCreated((data) =>
        _remoteAddList({
          id: data.id,
          title: data.title,
          boardId: data.boardId,
          taskIds: [],
        })
      ),
      onListReordered((data) =>
        _remoteReorderList(data.boardId, data.sourceIndex, data.destIndex)
      ),
      onBoardCreated((data) => _remoteAddBoard(data)),
    ]

    return () => unsubs.forEach((unsub) => unsub())
  }, [
    isAuthenticated,
    _remoteAddTask,
    _remoteUpdateTask,
    _remoteDeleteTask,
    _remoteMoveTask,
    _remoteAddList,
    _remoteReorderList,
    _remoteAddBoard,
  ])
}
