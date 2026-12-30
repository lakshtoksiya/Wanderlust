//Requiring the .env
if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}


//Requiring the Express
const express = require("express");
const app = express();

//Requiring the Mongoose
const mongoose = require("mongoose");

//Requiring the path
const path = require("path");

//saara data jo request ke andar aa rha hai vo PARSE ho sake
app.use(express.urlencoded({extended: true}));

//REQUIRING THE METHOD-OVERRIDE
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

//Requiring ejs-mate
const ejsMate = require("ejs-mate");  //helps to create mutiple templates and layouts
// Setting ejs-mate as the template engine
app.engine("ejs", ejsMate);


//Requiring ExpressError CLASS
const ExpressError = require("./utils/ExpressError.js");



//Requiring Express Router for Lisitng
const listingRouter = require("./routes/listing.js");


//Requiring Express Router for Review
const reviewRouter = require("./routes/review.js");


//Requiring Express Router for User
const userRouter = require("./routes/user.js");


//Setting-Up VIEW ENGINE and PATH for ejs
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


//Serving STATIC FILES(website -> img, css-styling, js logic servning with our templates) in a PUBLIC FOLDER
app.use(express.static(path.join(__dirname, "/public")));


//Requiring EXPRESS-SESSION Middleware
const session = require("express-session");
//Requiring MONGO-SESSION Middleware
const MongoStore = require("connect-mongo").default;   //it will create a mongo store for us

//FORMING CONNECTION WITH THE DATABASE
const dbUrl = process.env.ATLASDB_URL;



//Creating Mongo SESSION-OPTIONs
const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", (error) => {
    console.log("ERROR in MONGO SESSION STORE", error);
});

//Creating SESSION-OPTIONS
const sessionOptions = {
    store: store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};



//Requiring the CONNECT-FLASH
const flash = require("connect-flash");




//Requiring Passport
const passport = require("passport");
//Requiring Passport LOCAL-STRATERGY
const LocalStrategy = require("passport-local").Strategy;



//Requiring USER-MODEL
const User = require("./models/user.js");




main()
  .then((res) => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {   //CONNECTING WITH THE DATABSE WITH THE HELP OF ASYNC FUNCTION
    await mongoose.connect(dbUrl);  //mongoose connect toh karega database ke sath but ab
}                                   //hamare local sys wale DB ke sath nhi ATLAS wale DB ke sath


// //ROOT ROUTE
// app.get("/", (req, res) => {
//     res.send("Hi,I am Root");
// });


//Using SESSION as a Middleware
app.use(session(sessionOptions));

//Using connect-flash
app.use(flash());



//PASSPORT CONFIGURATION
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



//Creating CONNECT-FLASH Middleware for Messages
 //MIDDELWARE for Defining LOCALS
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    //abhi jis user ka SESSION chal rha hai uske releated info store karna
    res.locals.currUser = req.user; 
    next();
});



//Creating a new Demo Users Schema and adding it into the DataBase
// app.get("/demouser", async (req, res) =>  {
//   let fakeUser = new User({
//     email: "student@gmail.com",
//     username: "student",
//   });

  //Storing the user -> DataBase ke andar user ko save kar dega with this PASSWoRD
//   let registeredUser = await User.register(fakeUser, "hellostudent");
//   res.send(registeredUser);
// });



//Using Routers
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);




//SENDING STANDARD REESPONSE IF NONe OF THE ROUTE GETS THE REQUEST
app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "OOPS!Page Not Found!"));
})


//CUSTOM ERROR HANDLER -> MIDDLEWARE
app.use((err, req, res, next) => {
    let {statusCode=500, message = "Something went wrong !"} = err;
    res.status(statusCode).render("error.ejs", {message});
    // res.status(statusCode).send(message);
});


//Setting-Up the Server
app.listen(1000, () => {
    console.log(`Server is running on the port : ${1000}`);
});


//Deleting data from the data by
// Listing.findByIdAndDelete({_id: ""})
// .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });