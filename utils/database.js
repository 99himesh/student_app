const {Sequelize}=require('sequelize');

const sequelize = new Sequelize('studentApp', 'root', 'Himesh1999@', {
  host: 'localhost',
  dialect: 'mysql'
});


(async ()=>{try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
})();

module.exports=sequelize;





// const mysql=require("mysql2");



// const connection=mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     password:"Himesh1999@",
//     database:"studentApp"
// });

// connection.connect((err)=>{ 
//   if(err){
//     console.log(err);
//     return;
//   }
//   console.log("Connection has been created");
//   const createQuery=[
//              `CREATE TABLE IF NOT EXISTS Students(
//               id int primary key AUTO_INCREMENT,
//               name varchar(20),
//               email varchar(100),
//               age int
//             )`
//           ]
//    createQuery.map((query)=>{
//     return connection.execute(query,(err)=>{
//     if(err){
//         connection.end();
//         return;   
//     }
//     console.log("table is created ");
    
//    })
//    })
   
  
//   })


// module.exports=connection