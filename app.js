require('dotenv').config()
const express = require("express")
const userRouter = require("./routes/userRouter")


const app = express()

app.use(express.json())


app.use("/user", userRouter)

app.get("/", (req, res)=> res.send("App is running"))

module.exports = app