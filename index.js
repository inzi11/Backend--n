require("dotenv").config();
const express = require('express');


const app = express();


// get is used for setting the route
app.get("/", (req, res) => {
    res.send("Hello World");
})

app.get("/twitter", (req, res) => {
    res.send("inziAhmad");
})

// making another route to get data

app.get("/login", (req, res) => {
    res.send(`<h1>Kai be Samja? </h1>`)
})

// listen is used to set the port
app.listen(process.env.PORT, () => {
    console.log(`Ola Amigo!! Listening to port ${process.env.PORT}`);
})