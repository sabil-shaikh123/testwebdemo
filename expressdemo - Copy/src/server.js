const express = require("express")
const portno = 8000;

const app = express()

const data = require('./MOCK_DATA.json')

//to use middle ware we r using use function
app.use(express.json());

app.get("/api/users",(req,res) =>{
    return res.json(data)
})

app.get("/users",(req,res) => {
    const response = `<ul> ${data.map(
        (user) => `<li> ${user.email} </li>`
    )}<ul>`
    res.send(response)
})


app.get("/api/users/:id",(req,res) =>{
    const userid = req.params.id
    const user = data.find((user) => user.id == userid)
    return res.json(user)
})


app.get("/profile/:name",(req,res) =>{
    res.send("<h2> welcome user </h2>"+req.params.name)
})

app.post("/api/adduser",(req,res) =>{
    //gettting data from the request body
    console.log(req.body)
    return res.json({
        msg:"user is added succesfully "+req.body.user,
    })
})


app.get("/api/contact",(req,res) =>{
    //it will return the object having query parameter
    let params = req.query 
    let teckstack = ['c++','node js','react','mysql']
    console.log(params)
    console.log("user name is ",params.uname)
    console.log("bio ", params.bio)
    return res.json({
        username:params.uname,
        bio:params.bio,
        expert:teckstack

    })
})

app.get("/api/user",(req,res) =>{
    const param = req.query
    const username = param.username
    const pass = param.pass
    if(username =="sabil" && pass == "123"){
        return res.send("valid username and pass")
    }
    return res.send("invalid username and pass")
})



app.listen(portno,() =>{
    console.log(`server is running in port no ${portno}`)
})