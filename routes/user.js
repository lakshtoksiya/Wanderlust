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

//Requiring the USER-CONTROLLER
const userController = require("../controllers/user.js");



router
.route("/signup")
//To render sign-up form
.get( 
userController.renderSignupForm
)
//To sign-up
.post(
    wrapAsync(userController.signup)
);


router
.route("/login")
//To render login form
.get( 
    // "/login",
    userController.renderLoginForm
)
//To login
.post(
    // "/login",
    saveRedirectUrl, //redirect-url save karvaega req ke session body ke locals mein
    passport.authenticate("local", {
        failureRedirect: "/login",   //geting logged in with the help of passport
        failureFlash: true
    }),
    userController.login
);


router.get(
    "/logout", 
    userController.logout
);


module.exports = router;