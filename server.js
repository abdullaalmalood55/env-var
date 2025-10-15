const express = require("express")
const app = express()
require("dotenv").config()
app.get("/", (req, res) => {
  res.send("The server is running")
})
app.listen(3000, () => {
  console.log(`The secret is ${process.env.SECRET_PASSWORD}`)
  console.log("App is running on port 3000")
})
