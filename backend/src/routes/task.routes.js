const express = require("express")
const router = express.Router()
const Task = require("../models/Task")
const List = require("../models/List")

// ================= CREATE TASK =================
router.post("/", async (req, res) => {
  try {
    const { listId, title, description } = req.body

    const list = await List.findById(listId)
    if (!list) {
      return res.status(400).json({ message: "Invalid list" })
    }

    const task = await Task.create({
      listId,
      boardId: list.boardId,
      title,
      description,
    })

    res.status(201).json({
      id: task._id.toString(),
      title: task.title,
      description: task.description,
      listId: task.listId,
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to create task" })
  }
})


// ================= DELETE TASK =================
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id)

    if (!task) {
      return res.status(404).json({ message: "Task not found" })
    }

    res.status(200).json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to delete task" })
  }
})


// ================= MOVE TASK =================
router.put("/move", async (req, res) => {
  try {
    const { taskId, destListId } = req.body

    const task = await Task.findById(taskId)
    if (!task) {
      return res.status(404).json({ message: "Task not found" })
    }

    task.listId = destListId
    await task.save()

    res.status(200).json({ success: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to move task" })
  }
})

module.exports = router