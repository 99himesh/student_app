const express=require("express");
const app=express();
const db=require("./utils/database.js")
const studentRoute=require("./routes/studentRoutes.js")

app.use(express.json());


app.use("/students",studentRoute)




app.listen(3000,(err)=>{
    console.log("Server is listning");
    
})