
const express=require("express")

const app=express()


app.get("/user",(req,res)=>{
    res.send("Data from Get Route")
})

app.post("/user",(req,res)=>{
   res.send({name:"Ram", age:45})
})

app.delete("/user",(req,res)=>{
    res.send("User Deleted from DB")
})

///////////////////////////////////////////////////////////////////////////////////////


app.use("/app/test",(req,res)=>{
    res.send("Hello from /app/test ")
})

app.use("/app",(req,res)=>{
    res.send("Hello from /app")
})


// It is called request handller

app.use("/contact",(req,res)=>{
    res.send("Hello from contact ")
})
 
app.use("/",(req,res)=>{
    res.send("Hello from final route")
})


//Sequece of Route matter a lot always
app.listen(3000,()=>{
    console.log("Server is listing form 7777 port successfully");
    
})