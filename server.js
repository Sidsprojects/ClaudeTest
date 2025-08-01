const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())


// connecting to the database using mongoose
const dbConfig = require('./config/database.config')
const mongoose = require('mongoose')

mongoose.Promise = global.Promise

mongoose.connect(dbConfig.url, {
    useNewUrlParser: true
}).then(()=>{
    console.log("The database has connected successfully")
}).catch((err)=>{
    console.log("There was an error \n",err)
    process.exit()
})

const UserRoute = require('./routes/users')
app.use('/user',UserRoute)



app.get('/',(req,res)=>{
    // console.log(req.body)
    res.json({
        "message": "Hello Crud Node express"
    })    
})

app.listen(3000,()=>{
    console.log("listening on the port ",3000)
})
