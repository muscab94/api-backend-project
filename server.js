const express = require("express")
const mongoose = require("mongoose")
const studentModel = require("./model")


const app = express()


// serever json
app.use(express.json())

// connect
mongoose.connect("mongodb://localhost:27017/School").then(() =>{
    console.log("Succes Connection")
})

// create data
app.post("/create/student", async (req, res) => {
    const newData = studentModel(req.body)
    const saveData = await newData.save()
    if(saveData){
        res.send(saveData)
    }
    
})

// read
app.get("/read/student", async (req, res) => {
    const getData = await studentModel.find()
    if(getData){
        res.send(getData)
    }
})

// Assigment
// create hospital backend sysytem use two collection(paition, doctor) 
// make it create and read

app.listen(7000, () => console.log("server is runing..."))