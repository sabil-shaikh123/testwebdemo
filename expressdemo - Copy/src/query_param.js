const express = require("express")
const portno = 8000;

const app = express()


app.get("/api/user",(req,res) =>{
    const param = req.query
    const username = param.username
    const pass = param.pass
    if(username =="sabil" && pass == "123"){
        return "valid username and pass"
    }
    return "invalid username and pass"
})