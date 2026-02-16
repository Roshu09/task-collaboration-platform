import { create } from "zustand"
import { toast } from "sonner"
import {
  loginUser,
  fetchBoards,
  fetchBoardById,
  createBoard as createBoardApi,
  createList as createListApi,
  createTask as createTaskApi,
  updateTaskApi,
  deleteTaskApi,
  moveTaskApi,
  reorderLists as reorderListsApi,
} from "@/services/api"

export interface Task {
  id: string
  title: string
  description?: string
  listId: string
}

export interface List {
  id: string
  title: string
  boardId: string
  taskIds: string[]
}

export interface Board {
  id: string
  title: string
}

interface BoardState {
  boards: Board[]
  lists: List[]
  tasks: Task[]
  selectedBoardId: string | null
  isAuthenticated: boolean
  user: { email: string } | null

  initialize: () => Promise<void>

  login: (email: string, password: string) => void
  logout: () => void

  selectBoard: (boardId: string) => void
  addBoard: (title: string) => void
  addList: (title: string) => void

  addTask: (listId: string, title: string, description?: string) => void
  updateTask: (
    taskId: string,
    updates: Partial<Pick<Task, "title" | "description">>
  ) => void
  deleteTask: (taskId: string) => void

  moveTask: (
    sourceListId: string,
    destListId: string,
    sourceIndex: number,
    destIndex: number
  ) => void
  reorderList: (sourceIndex: number, destIndex: number) => void
}



export const useBoardStore = create<BoardState>((set, get) => ({
  boards: [],
  lists: [],
  tasks: [],
  selectedBoardId: null,

  isAuthenticated: false,
  user: null,

  // ================= INITIALIZE FROM BACKEND =================

  initialize: async () => {
    try {
      const boards = await fetchBoards()
      set({ boards })

      if (boards.length > 0) {
        const boardId = boards[0].id
        set({ selectedBoardId: boardId })

        const boardData = await fetchBoardById(boardId)

        set({
          lists: boardData.lists || [],
          tasks: boardData.tasks || [],
        })
      }
    } catch (err) {
      console.error("Initialization failed", err)
    }
  },

  // ================= AUTH =================

  login: (email, password) => {
    set({ isAuthenticated: true, user: { email } })
    localStorage.setItem("user", JSON.stringify({ email }))
    loginUser(email, password).catch(() => {})
  },

  logout: () => {
    localStorage.removeItem("user")
    set({ isAuthenticated: false, user: null })
  },

  // ================= BOARDS =================

  selectBoard: async (boardId) => {
    set({ selectedBoardId: boardId })

    try {
      const boardData = await fetchBoardById(boardId)
      set({
        lists: boardData.lists || [],
        tasks: boardData.tasks || [],
      })
    } catch (err) {
      console.error("Failed to load board")
    }
  },

  addBoard: async (title) => {
    try {
      const newBoard = await createBoardApi(title)
      set((s) => ({
        boards: [...s.boards, newBoard],
        selectedBoardId: newBoard.id,
      }))
    } catch {
      toast.error("Failed to create board")
    }
  },

  // ================= LISTS =================

  addList: async (title) => {
    const boardId = get().selectedBoardId
    if (!boardId) return

    try {
      const newList = await createListApi(boardId, title)
      set((s) => ({
        lists: [...s.lists, newList],
      }))
    } catch {
      toast.error("Failed to create list")
    }
  },

  reorderList: async (sourceIndex, destIndex) => {
    const boardId = get().selectedBoardId
    if (!boardId) return

    try {
      await reorderListsApi(boardId, sourceIndex, destIndex)
      get().initialize()
    } catch {
      toast.error("Failed to reorder lists")
    }
  },

  // ================= TASKS =================

  addTask: async (listId, title, description) => {
    try {
      await createTaskApi(listId, title, description)
      await get().initialize()
    } catch {
      toast.error("Failed to create task")
    }
  },

  updateTask: async (taskId, updates) => {
    try {
      await updateTaskApi(taskId, updates)
      await get().initialize()
    } catch {
      toast.error("Failed to update task")
    }
  },

  deleteTask: async (taskId) => {
    try {
      await deleteTaskApi(taskId)
      await get().initialize()
    } catch {
      toast.error("Failed to delete task")
    }
  },

  moveTask: async (
    sourceListId,
    destListId,
    sourceIndex,
    destIndex
  ) => {
    try {
      const taskId =
        get().lists.find((l) => l.id === sourceListId)?.taskIds[sourceIndex]

      if (!taskId) return

      await moveTaskApi({
        taskId,
        sourceListId,
        destListId,
        sourceIndex,
        destIndex,
      })

      await get().initialize()
    } catch {
      toast.error("Failed to move task")
    }
  },
}))
