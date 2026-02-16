const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const dotenv = require("dotenv")
const http = require("http")
const { Server } = require("socket.io")

dotenv.config()

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: "*" },
})

app.use(cors())
app.use(express.json())

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err))

app.use("/api/boards", require("./routes/board.routes"))
app.use("/api/lists", require("./routes/list.routes"))
app.use("/api/tasks", require("./routes/task.routes"))


io.on("connection", (socket) => {
  console.log("User connected:", socket.id)

  socket.on("joinBoard", (boardId) => {
    socket.join(boardId)
  })

  socket.on("disconnect", () => {
    console.log("User disconnected")
  })
})

const PORT = process.env.PORT || 5000
server.listen(PORT, () => console.log(`Server running on ${PORT}`))
