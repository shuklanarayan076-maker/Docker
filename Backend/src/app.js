import express from "express"

const app = express()

app.get("/",(req,res)=>{
    res.status(200).json("Hello Brother")
})

app.get("/api/data", (req,res)=>{
    const data ={
        id:1,
        name:"John Doe",
        description:"This is a sample data"
    }
    res.status(200).json(data)
})

app.get("/api/health", (req,res)=>{
    res.status(200).json("OK")
})

export default app;