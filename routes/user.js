//Requiring the Express
const express = require("express");

//Creating the Router Object 
const router = express.Router();

//Requiring USER-MODEL
const User = require("../models/user.js");

//Requiring the wrapASYNC
const wrapAsync = require("../utils/wrapAsync.js");

//Requirning the PASSPORT
const passport = require("passport");



router.get("/signup", (req, res) => {
    res.render("users/signup.ejs");
});


router.post("/signup", wrapAsync(async(req, res) => {
    try {
        let {username, email, password} = req.body;
    //Creating New User
        const newUser = new User({username, email});
    //newUser ko register karwa ne ke liye DATABASE ke andar
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
    //jaise hi user register ho jaega toh -> Message FLASH kara dete hai
        req.flash("success", "Welcome to Wanderlust!");
        res.redirect("/listings");
    } catch(err)  {
        req.flash("error", err.message);
        res.redirect("/signup");
    };
   })
);


router.get("/login",(req, res) => {
    res.render("users/login.ejs");
});


router.post(
    "/login", 
    passport.authenticate("local", {
        failureRedirect: "/login", 
        failureFlash: true
    }),
    async (req, res) => {
      req.flash("success", "Welcome back to Wanderlust");
      res.redirect("/listings");
  }
);

module.exports = router;