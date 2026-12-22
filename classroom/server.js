//Requiring the EXPRESS
const express = require("express");
const app = express();

//Requiring EXPRESS-SESSION Middleware
const session = require("express-session");

//Using SESSION as a Middleware
app.use(session({ secret: "musupersecretstring"}));

app.get("/test", (req, res) => {
    res.send("Test Successfull !");
});