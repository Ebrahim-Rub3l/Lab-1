const express = require ('express')
const getMiddleware = require('./getMiddleware/getMiddleware')
const getController = require('./getController/getController')
const app = express ()

app.use(express.json ())

app.get("/", getMiddleware, getController)

app.listen(5000,() =>{
    console.log("Server Is Running")
})