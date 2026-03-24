require('dotenv').config()
const express = require('express')  // Import the Express library  syntax for importing the Express library, which is a web application framework for Node.js. It allows you to create web servers and APIs easily.
// import express from 'express';  // This is the ES6 module syntax for importing the Express library. However, since the package.json specifies "type": "commonjs", you should use the CommonJS syntax (require) instead.


 const app = express() // Create an instance of the Express application. This instance will be used to define routes and middleware for handling HTTP requests.

const port = 3000   // port number on which the server will listen for incoming requests

app.get('/', (req, res) => {   // Define a route for the root URL ('/'). When a GET request is made to this URL, the callback function will be executed. The callback function takes two parameters: req (the request object) and res (the response object).
  res.send('Hello World!')  // Inside the callback function, we use the res.send() method to send a response back to the client. In this case, we are sending the string 'Hello World!'.
})

app.get('/instagram', (req, res) => {  
  res.send('This is the Instagram page!')  
})

app.get('/login',(req,res) => {  
  res.send('This is the login page!')  
})

app.get('/youtube',(req,res) =>{
    res.send("<h2>hello ravi </h2>")
})

app.listen(process.env.PORT, () => {  // Start the server and have it listen on the specified port. The second argument is a callback function that will be executed once the server is up and running.
  console.log(`Example app listening on port ${port}`)
})

