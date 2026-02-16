import { io, type Socket } from "socket.io-client"

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000"

let socket: Socket | null = null

function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      transports: ["websocket"],
    })
  }
  return socket
}

export function connectSocket() {
  const s = getSocket()
  if (!s.connected) {
    s.connect()
  }
}

export function disconnectSocket() {
  const s = getSocket()
  if (s.connected) {
    s.disconnect()
  }
}

export function joinBoard(boardId: string) {
  getSocket().emit("board:join", boardId)
}

export function leaveBoard(boardId: string) {
  getSocket().emit("board:leave", boardId)
}

// Emit helpers -- fire after optimistic updates succeed on the server
export function emitTaskCreated(task: {
  id: string
  listId: string
  title: string
  description?: string
}) {
  getSocket().emit("task:created", task)
}

export function emitTaskUpdated(task: {
  id: string
  title?: string
  description?: string
}) {
  getSocket().emit("task:updated", task)
}

export function emitTaskDeleted(taskId: string, listId: string) {
  getSocket().emit("task:deleted", { taskId, listId })
}

export function emitTaskMoved(payload: {
  taskId: string
  sourceListId: string
  destListId: string
  sourceIndex: number
  destIndex: number
}) {
  getSocket().emit("task:moved", payload)
}

export function emitListCreated(list: {
  id: string
  boardId: string
  title: string
}) {
  getSocket().emit("list:created", list)
}

export function emitListReordered(payload: {
  boardId: string
  sourceIndex: number
  destIndex: number
}) {
  getSocket().emit("list:reordered", payload)
}

export function emitBoardCreated(board: { id: string; title: string }) {
  getSocket().emit("board:created", board)
}

// Listener registration
type Unsubscribe = () => void

export function onTaskCreated(
  cb: (data: { id: string; listId: string; title: string; description?: string }) => void
): Unsubscribe {
  const s = getSocket()
  s.on("task:created", cb)
  return () => s.off("task:created", cb)
}

export function onTaskUpdated(
  cb: (data: { id: string; title?: string; description?: string }) => void
): Unsubscribe {
  const s = getSocket()
  s.on("task:updated", cb)
  return () => s.off("task:updated", cb)
}

export function onTaskDeleted(
  cb: (data: { taskId: string; listId: string }) => void
): Unsubscribe {
  const s = getSocket()
  s.on("task:deleted", cb)
  return () => s.off("task:deleted", cb)
}

export function onTaskMoved(
  cb: (data: {
    taskId: string
    sourceListId: string
    destListId: string
    sourceIndex: number
    destIndex: number
  }) => void
): Unsubscribe {
  const s = getSocket()
  s.on("task:moved", cb)
  return () => s.off("task:moved", cb)
}

export function onListCreated(
  cb: (data: { id: string; boardId: string; title: string }) => void
): Unsubscribe {
  const s = getSocket()
  s.on("list:created", cb)
  return () => s.off("list:created", cb)
}

export function onListReordered(
  cb: (data: { boardId: string; sourceIndex: number; destIndex: number }) => void
): Unsubscribe {
  const s = getSocket()
  s.on("list:reordered", cb)
  return () => s.off("list:reordered", cb)
}

export function onBoardCreated(
  cb: (data: { id: string; title: string }) => void
): Unsubscribe {
  const s = getSocket()
  s.on("board:created", cb)
  return () => s.off("board:created", cb)
}
