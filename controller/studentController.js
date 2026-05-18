const db=require("../utils/database.js")
const students=require("../model/studentsModel.js")
const addStudents=(req,res)=>{
  
  try {
        const {name,email,age}=req.body;
        const student=students.create({
            name,email
        });
        res.status(201).send(`Student has been created by name ${name}`)

        } catch (error) {
            res.status(500).send('Unable to make an entry');
        }
//   const addQuery=`INSERT INTO Students (name,email,age) values (?,?,?)`;
//   db.execute(addQuery,[name,email,age],(err,result)=>{
//     if(err){
//         console.log(err.message);
//         res.status(500).send(err.message);
//         return;
//     }
//     res.status(200).send({message:`Student created with ${name}`})
//   })
}
const getStudent=async(req,res)=>{
    // const getQuery=`Select * from Students`;
    // db.execute(getQuery,(err,result)=>{
    //     if(err){
    //         console.log(err.message);  
    //         res.status(500).send(err.message);
    //         return
    //     }
    //     res.status(200).send({data:result,message:"Fetch students successfully"})
    // })

    try {
        const student=await students.findAll();
        res.status(200).send({success:true,data:student,message:"Student fetch successfully"})
        
    } catch (error) {
     console.log(error);
     res.status(500).send("Student can not get")
        
    }
}
const getStudentById=async(req,res)=>{
    const {id}=req.params;
    // const getbyIdQuery=`SELECT * FROM Students WHERE id=${id}`;
    //  db.execute(getbyIdQuery,(err,result)=>{
    //     if(err){
    //         console.log(err.message);
    //         res.status(500).send(err.message);
    //         return;
    //     }
    //     res.status(200).send({data:result,message:"Student fetch successfully"})
    //  }) 
    try {
        const student=await students.findByPk(id);
        console.log(student,"student");
        
        if(!student){
            res.status(404).send("Student not found")
        }
            res.status(200).send({success:true,data:student,message:"Student fetch successfully"})
        
    } catch (error) {
     console.log(error);
     res.status(500).send("Student can not get")
        
    }
     
}
const deleteStudent=async(req,res)=>{
    // const deleteQuery=`DELETE FROM Students WHERE id=${id}`
    // db.execute(deleteQuery,(err,result)=>{
    //     if(err){
    //         console.log(err.message);
    //         res.status(500).send(err.message)
    //         return;
    //     }
    //     if(result.affectedRows==0){
    //         res.status(404).send("Student not found")
    //     }
    //     console.log(result);
        

    //     res.status(200).send({data:result,message:`student has been deleted with id ${id}`})
    // })

    try {
       const {id}=req.params;
       const student=await students.destroy({
        where:{
            id:id
        }
       });

      if(!student){
        res.status(404).send("Student not found");
      }
      res.status(200).send("Student has been deleted successfully")
        
    } catch (error) {
        res.status(500).send("Something went wrong")
    }
}
const updateStudent=async(req,res)=>{
    const {id}=req.params;
    const {name,email,age}=req.body;
    // const updateQuery=`UPDATE Students
    //                     set
    //                     name= IFNULL(?, name) ,
    //                     email= IFNULL(?, email),
    //                     age= IFNULL(?, age)  
    //                     WHERE id=?`;
    // db.execute(updateQuery,[name ?? null,email ?? null,age ?? null,id],(err,result)=>{
    //     if(err){
    //         console.log(err.message);    
    //         res.status(500).send(err.message);
    //         return;
    //     }
    //     if(result.affectedRows==0){
    //         res.status(404).send("Student not found")
    //     }
    //     res.status(200).send({data:result,message:`student details have been updated with id ${id}`})
    // })
        try {
    
        const student=await students.findByPk(id);
        if(!student){
            res.status(404).send("Student not found")
        }
        student.name=name ?? student.name;
        student.email=email ?? student.email;
        student.age=age ?? student.age;
        await student.save();
        res.status(200).send({success:true,data:student,message:"Student update success fullly"})
        } catch (error) {
            console.log(error);
            
            res.status(500).send("student can not update")
        }
}



module.exports={
    addStudents,
    getStudent,
    getStudentById,
    deleteStudent,
    updateStudent
}