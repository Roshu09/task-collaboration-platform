const express = require("express")
const router = express.Router()
const List = require("../models/List")

// CREATE LIST
router.post("/", async (req, res) => {
  try {
    const { boardId, title } = req.body

    const list = await List.create({
      boardId,
      title,
    })

    res.json({
      id: list._id.toString(),
      title: list.title,
      boardId: list.boardId,
      taskIds: [],
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to create list" })
  }
})

module.exports = router
