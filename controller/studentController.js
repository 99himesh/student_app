const db=require("../utils/database.js")

const addStudents=(req,res)=>{
  const {name,email,age}=req.body;
  const addQuery=`INSERT INTO Students (name,email,age) values (?,?,?)`;
  db.execute(addQuery,[name,email,age],(err,result)=>{
    if(err){
        console.log(err.message);
        res.status(500).send(err.message);
        return;
    }
    res.status(200).send({message:`Student created with ${name}`})
  })
}
const getStudent=(req,res)=>{
    const getQuery=`Select * from Students`;
    db.execute(getQuery,(err,result)=>{
        if(err){
            console.log(err.message);  
            res.status(500).send(err.message);
            return
        }
        res.status(200).send({data:result,message:"Fetch students successfully"})
    })
}
const getStudentById=(req,res)=>{
    const {id}=req.params;
    const getbyIdQuery=`SELECT * FROM Students WHERE id=${id}`;
     db.execute(getbyIdQuery,(err,result)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }
        res.status(200).send({data:result,message:"Student fetch successfully"})
     })
     
}
const deleteStudent=(req,res)=>{
    const {id}=req.params;
    const deleteQuery=`DELETE FROM Students WHERE id=${id}`
    db.execute(deleteQuery,(err,result)=>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message)
            return;
        }
        if(result.affectedRows==0){
            res.status(404).send("Student not found")
        }
        console.log(result);
        

        res.status(200).send({data:result,message:`student has been deleted with id ${id}`})
    })
}
const updateStudent=(req,res)=>{
    const {id}=req.params;
    const {name,email,age}=req.body;
    const updateQuery=`UPDATE Students
                        set
                        name= IFNULL(?, name) ,
                        email= IFNULL(?, email),
                        age= IFNULL(?, age)  
                        WHERE id=?`;
    db.execute(updateQuery,[name ?? null,email ?? null,age ?? null,id],(err,result)=>{
        if(err){
            console.log(err.message);    
            res.status(500).send(err.message);
            return;
        }
        if(result.affectedRows==0){
            res.status(404).send("Student not found")
        }
        res.status(200).send({data:result,message:`student details have been updated with id ${id}`})
    })
}



module.exports={
    addStudents,
    getStudent,
    getStudentById,
    deleteStudent,
    updateStudent
}