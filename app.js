//Requiring the Express
const express = require("express");
const app = express();
//Requiring the Mongoose
const mongoose = require("mongoose");
//Requiring the Listing Model
const Listing = require("./models/listing.js");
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

//Requiring the wrapAsync
const wrapAsync = require("./utils/wrapAsync.js");

//Requiring ExpressError CLASS
const ExpressError = require("./utils/ExpressError.js");

//Requiring JOI-SCHEMA Validation for Listing
const {listingSchema} = require("./schema.js");

//Requiring JOI-SCHEMA Validation for Review
const {reviewSchema} = require("./schema.js");

//Requiring REVIEW-MODEL 
const Review = require("./models/review.js");


//Requiring Express Router for Lisitng
const listings = require("./routes/listing.js");


//Requiring Express Router for Review
const reviews = require("./routes/review.js");

//Setting-Up VIEW ENGINE and PATH for ejs
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//Serving STATIC FILES(website -> img, css-styling, js logic servning with our templates) in a PUBLIC FOLDER
app.use(express.static(path.join(__dirname, "/public")));


//FORMING CONNECTION WITH THE DATABASE
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then((res) => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
    await mongoose.connect(MONGO_URL);
}


//ROOT ROUTE
app.get("/", (req, res) => {
    res.send("Hi,I am Root");
});






app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);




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