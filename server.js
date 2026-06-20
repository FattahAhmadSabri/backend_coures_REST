const express = require("express")
const studentRoute = require("./router/studentRoute")
const courseRoute = require("./router/courseRoute")
const port = 4000

const app = express()
app.use(express.json())

app.get("/",(req,res)=>{
    try {
        res.status(200).json({message : "Welcome message"})
    } catch (error) {
        res.status(500).json({message : error.message})
    }
})
app.use("/students",studentRoute)
app.use("/courses",courseRoute )

app.use((req, res) => {
  res.status(404).send("<h1>Page not found</h1>");
});
app.listen(port,()=>{
    console.log("server connected")
})