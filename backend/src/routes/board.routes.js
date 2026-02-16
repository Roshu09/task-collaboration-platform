const express = require("express")
const router = express.Router()
const Board = require("../models/Board")
const List = require("../models/List")
const Task = require("../models/Task")

// GET all boards
router.get("/", async (req, res) => {
  const boards = await Board.find()

  const formatted = boards.map((b) => ({
    id: b._id.toString(),
    title: b.title,
  }))

  res.json(formatted)
})


// GET board with lists and tasks
router.get("/:id", async (req, res) => {
  const boardId = req.params.id

  const lists = await List.find({ boardId })
  const tasks = await Task.find({ boardId })

  // Attach taskIds to lists
  const listsWithTaskIds = lists.map((list) => ({
    id: list._id.toString(),
    title: list.title,
    boardId: list.boardId,
    taskIds: tasks
      .filter((t) => t.listId === list._id.toString())
      .map((t) => t._id.toString()),
  }))

  const formattedTasks = tasks.map((task) => ({
    id: task._id.toString(),
    title: task.title,
    description: task.description,
    listId: task.listId,
  }))

  res.json({
    lists: listsWithTaskIds,
    tasks: formattedTasks,
  })
})

// Create board
router.post("/", async (req, res) => {
  const { title } = req.body
  const board = await Board.create({ title })
  res.json({ id: board._id.toString(), title: board.title })
})

module.exports = router
