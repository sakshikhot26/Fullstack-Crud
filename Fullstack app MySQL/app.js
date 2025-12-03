// const express = require('express')

// const mysql = require('mysql2')

// const app = express()

// require('dotenv').config()

// const port = process.env.port || 5000

// app.use(express.json())

// const db = mysql.createConnection({
//     user:'root',
//     host:'localhost',
//     password:'root',
//     database:'fruits'

// })

// db.connect((err,result)=>{
//    if(err){
//     console.log("connection problem")
//     return
//    }
//    console.log("database connected successfully 🔥")

// })



// app.get('/',(req,res)=>{
//    db.query('select * from fruit_info',(err,result)=>{

//      if(err) return res.status(400).json({message:err})

//             res.status(200).json(result)
//    })
// })


// app.get('/:id',(req,res)=>{
   
//      const {id} = req.params
//     db.query(`select * from fruit_info where id = ${id}`,(err,result)=>{
//          if(err) return res.status(400).json({message:err})

//             res.status(200).json(result)
//     })
// })


// app.post('/',(req,res)=>{
//     const {name,pic,price} = req.body
//       db.query(`insert into fruit_info(name,pic,price) values ('${name}','${pic}',${price})`,(err,result)=>{
//          if(err) return res.status(400).json({message:err})
//             res.status(201).json({message:"record create successfully 🔥"})
//     })
   
// })


// app.put('/:id',(req,res)=>{
    
//      const{name,pic,price}= req.body
//     const {id} = req.params
//   db.query(`update fruit_info set name = '${name}', pic = '${pic}', price = ${price} where id = ${id}`,(err,result)=>{
//      if(err) return res.status(400).json({message:err})

//         res.status(201).json({message:"update successfully"})
//   })
// })


// app.delete('/:id',(req,res)=>{
//     const {id} = req.params
//     db.query(`delete from fruit_info where id = ${id}`,(err,result)=>{
//          if(err) return res.status(400).json({message:err})

//             res.status(200).json({message:"deleted successfully"})
//     })

// })



// app.listen(port,()=>{
//     console.log(`we are running at ${port}`)
// })






const express = require('express')
const mysql = require('mysql2')
const app = express()
const cors = require('cors') 
require('dotenv').config()
const port = process.env.port || 5000
app.use(express.json())
app.use(cors()) 

const db = mysql.createConnection({
    user:'root',
    host:'localhost',
    password:'root',
    database:'fruits'
})

db.connect((err,result)=>{
   if(err){
     console.log("connection problem")
     return
   }
   console.log("database connected successfully 🔥")
})

app.get('/', (req, res) => {
   db.query('select * from fruit_info', (err, result) => {
     if (err) return res.status(400).json({ message: err })
     res.status(200).json(result)
   })
})

app.get('/:id', (req, res) => {
   const { id } = req.params
   db.query(`select * from fruit_info where id = ${id}`, (err, result) => {
     if (err) return res.status(400).json({ message: err })
     res.status(200).json(result)
   })
})

app.post('/', (req, res) => {
  const { name, pic, price } = req.body;
  const errors = [];

  if (!name || name.trim() === '') {
    errors.push("name is required");
  }
  if (!pic || pic.trim() === '') {
    errors.push("pic is required");
  }
  if (price === undefined || price === null || price === '') {
    errors.push("price is required");
  } else if (isNaN(price)) {
    errors.push("price must be a number");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  
  db.query(
    `insert into fruit_info(name, pic, price) values (?, ?, ?)`,
    [name, pic, price],
    (err, result) => {
      if (err) return res.status(400).json({ message: err });
      res.status(201).json({ message: "record created successfully 🔥" });
    }
  );
});


app.put('/:id', (req, res) => {
   const { name, pic, price } = req.body
   const { id } = req.params

   if (!name || name.trim() === '') {
     return res.status(400).json({ message: "name is required" })
   }
   if (!pic || pic.trim() === '') {
     return res.status(400).json({ message: "pic is required" })
   }
   if (price === undefined || price === null) {
     return res.status(400).json({ message: "price is required" })
   }
   if (isNaN(price)) {
     return res.status(400).json({ message: "price must be a number" })
   }

   db.query(
     `update fruit_info set name = ?, pic = ?, price = ? where id = ?`,
     [name, pic, price, id],
     (err, result) => {
       if (err) return res.status(400).json({ message: err })
       res.status(200).json({ message: "update successfully" })
     }
   )
})

app.delete('/:id', (req, res) => {
   const { id } = req.params
   db.query(`delete from fruit_info where id = ?`, [id], (err, result) => {
     if (err) return res.status(400).json({ message: err })
     res.status(200).json({ message: "deleted successfully" })
   })
})

app.listen(port, () => {
  console.log(`we are running at ${port}`)
})
