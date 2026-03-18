const dotenv = require('dotenv')
dotenv.config()
const express = require('express')
const users =require('./MOCK_DATA.json')
const app = express()

const mongoose = require('mongoose')



mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log(`DB CONNECTED SUCCESSFULLY`)
}).catch(err=>{
  console.log(`ERROR IN DB CONNECTION ${err}`)
})

app.get('/', (req, res) => {
  const html = `
  <ul>
  ${users.map(user => `<li>${user.first_name}</li>`).join("")}
  
  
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