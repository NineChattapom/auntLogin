const express = require('express')
const mongoose = require('mongoose')
const morgan = require('morgan')
const bodyParser =require('body-parser')
 const cors =require('cors')
require('dotenv').config();


const connectDB =require('./config/db')
const  {readdirSync} =require("fs")

//router

// const authRoter = require('./Routes/auth')

//app 
const app =  express();
connectDB();

//middleware
app.use(morgan("dev"))
app.use(bodyParser.json({limit:'20mb'}))
app.use(cors())

// Routes
// app.get('/nine',(req,res)=>{
//     res.send('hello')
// })

// app.use('/api',authRoter)


readdirSync('./Routes').map((r)=>app.use('/api',require("./Routes/"+r)));

// run server
const port = 5000
app.listen(port,()=>console.log('server is running on port' + port))