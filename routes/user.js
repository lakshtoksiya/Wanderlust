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

//Requiring the saveREDIRECT Url Middleware for user to access the oringinal path he was trying to access when he was not logged in
const { saveRedirectUrl } = require("../middleware.js");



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

    req.login(registeredUser, (err) => {
        //if user is not registered
        if(err) {
            return next(err);
        }
        //if user successfully registered
        req.flash("success", "Welcome to Wanderlust!");
        res.redirect("/listings");
    });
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
    saveRedirectUrl, //redirect-url save karvaega req ke session body ke locals mein
    passport.authenticate("local", {
        failureRedirect: "/login",   //geting logged in with the help of passport
        failureFlash: true
    }),
    async (req, res) => {
      req.flash("success", "Welcome back to Wanderlust");
      let redirectUrl = res.locals.redirectUrl || "/listings";
      res.redirect(redirectUrl);
  }
);


router.get("/logout", (req, res) => {
    req.logout((err) => {
    if(err){
        return next(err);
    }
     req.flash("success", "You are logged out !");
     res.redirect("/listings");
   });
});

module.exports = router;