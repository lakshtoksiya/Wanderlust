//Requiring USER-MODEL
const User = require("../models/user");


//To render sign-up form
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
}

//To sign-up
module.exports.signup = async(req, res) => {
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
   };


//To render login form
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

//To login 
module.exports.login =  async (req, res) => {
    req.flash("success", "Welcome back to Wanderlust");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};


//To logout
module.exports.logout = (req, res) => {
    req.logout((err) => {
    if(err){
        return next(err);
    }
     req.flash("success", "You are logged out !");
     res.redirect("/listings");
   });
};