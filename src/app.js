
const express=require("express")

const app=express()

app.use("/app",(req,res)=>{
    res.send("Hello from /")
})

// It is called request handller

app.use("/contact",(req,res)=>{
    res.send("Hello from contact ")
})

app.listen(3000,()=>{
    console.log("Server is listing form 7777 port successfully");
    
})