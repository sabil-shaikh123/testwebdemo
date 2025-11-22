const express = require("express")
const portno = 8000;

var app = express() ;//creates an express application

//get -- get the data
//post -- add new data
//put -- update the data
//delete -- delete the information
//patch --similar to update

app.get("/",(req,res) =>{
    //it will wirte the data
    res.write("hello home page")
    //end is the method signal that we r done with update
    res.end();
})

app.get("/home",(req,res) => {
    res.send("hello from home page") //it will send the response
})


//starting the server
app.listen(portno,() =>{
    console.log(`server is running in port no ${portno}`);
})