const express=require("express");
const app=express();
const db=require("./utils/database.js")
const studentRoute=require("./routes/studentRoutes.js")
const studentModel=require("./model/studentsModel.js")
app.use(express.json());


app.use("/students",studentRoute)

    db.sync().then(()=>{
    app.listen(3000,(err)=>{
        console.log("Server is running");
        
    })
    }).catch((err)=>{
            console.log(err);
            
        })


