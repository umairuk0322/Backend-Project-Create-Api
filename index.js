const dotenv = require('dotenv')
dotenv.config()
// const mongoose = require('mongoose')
const express = require('express')
const users =require('./MOCK_DATA.json')
const app = express()


// mongoose.connect(process.env.MONGO_URI).then(() => {
//   console.log(`DB CONNECTED SUCCESSFULLY`)
// }).catch(err=>{
//   console.log(`ERROR IN DB CONNECTION ${err}`)
// })

// const userSchema = new mongoose.Schema({
//   id:Number,
//   first name:String,
//   last name:String,
//   Email:String,
//   gender:String,
//   job title:String,

// })

app.get('/', (req, res) => {
  const html = `
  <ul>
  ${users.map(user => `<li>  ${user.id} - ${user.first_name} - ${user.last_name} - ${user.email} - ${user.gender} - ${user.Job_title} </li>`).join("")}
  
  
  
  </ul>
  `
  res.send(html)
})

app.get('/api', (req, res) => {
  return res.json(users)
})

app.get('/:id', (req, res) => {
  const id = Number(req.params.id)
  const user = users.find(user => user.id === id)
  return res.json(user)
})


app.listen(process.env.port, () => {
    console.log(`Server started at port:${process.env.port}`)
})