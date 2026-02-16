import axios from "axios"

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
})

// --- Auth ---

export async function loginUser(email: string, password: string) {
  const response = await api.post("/auth/login", { email, password })
  return response.data
}

// --- Boards ---

export async function fetchBoards() {
  const response = await api.get("/boards")
  return response.data
}

export async function fetchBoardById(boardId: string) {
  const response = await api.get(`/boards/${boardId}`)
  return response.data
}

export async function createBoard(title: string) {
  const response = await api.post("/boards", { title })
  return response.data
}

// --- Lists ---

export async function createList(boardId: string, title: string) {
  const response = await api.post("/lists", { boardId, title })
  return response.data
}

export async function reorderLists(
  boardId: string,
  sourceIndex: number,
  destIndex: number
) {
  const response = await api.put("/lists/reorder", {
    boardId,
    sourceIndex,
    destIndex,
  })
  return response.data
}

// --- Tasks ---

export async function createTask(
  listId: string,
  title: string,
  description?: string
) {
  const response = await api.post("/tasks", { listId, title, description })
  return response.data
}

export async function updateTaskApi(
  taskId: string,
  updates: { title?: string; description?: string }
) {
  const response = await api.put(`/tasks/${taskId}`, updates)
  return response.data
}

export async function deleteTaskApi(taskId: string) {
  const response = await api.delete(`/tasks/${taskId}`)
  return response.data
}

export async function moveTaskApi(payload: {
  taskId: string
  sourceListId: string
  destListId: string
  sourceIndex: number
  destIndex: number
}) {
  const response = await api.put("/tasks/move", payload)
  return response.data
}

export default api
