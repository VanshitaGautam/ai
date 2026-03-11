require("dotenv").config()

const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const rateLimit = require("express-rate-limit")

const uploadRoute = require("./routes/upload")

const app = express()

app.use(cors())
app.use(express.json())

app.use(helmet())

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})

app.use(limiter)

app.use("/api", uploadRoute)

app.listen(5000, () => {
  console.log("Server running on port 5000")
})