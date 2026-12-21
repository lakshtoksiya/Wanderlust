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

//JOI_SCHEMA VALIDATION for LISTING
const validateListing = (req, res, next) => {
    let {error} = listingSchema.validate(req.body);
   if(error){
    let errMsg = error.details.map((el) => el.message).join(",");
                  //saari-ki-saari error details se -> individual el ka message return hokar aa jayega
    throw new ExpressError(400, errMsg);
   }
    else {
        next();
    }
};


//JOI_SCHEMA VALIDATION for REVIEW
const validateReview = (req, res, next) => {
    let {error} = reviewSchema.validate(req.body);
   if(error){
    let errMsg = error.details.map((el) => el.message).join(",");
                  //saari-ki-saari error details se -> individual el ka message return hokar aa jayega
    throw new ExpressError(400, errMsg);
   }
    else {
        next();
    }
};


//INDEX ROUTE (TO PRINT ALL THE DATA)
app.get("/listings", wrapAsync(async (req, res) => {
       const allListings = await Listing.find({});
       res.render("listings/index.ejs", {allListings});
    }));


//NEW ROUTE
app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs")
});


//SHOW ROUTE(individual listing ka poora-ka-poora data print karvana)
app.get("/listings/:id" , wrapAsync(async (req, res) => {
    let {id} = req.params;//extracting the id
    const listing = await Listing.findById(id).populate("reviews");;   //finding on the basis of id
        //jo bhi data aaega usee ham pass kar denge show.ejs ko
        res.render("listings/show.ejs", {listing});
}));


//CREATE ROUTE(accepting request from new route)
   //ASYNCHRONOUS FUNCTION because we are performing changes in the DataBase
app.post(
    "/listings", 
    validateListing,
    wrapAsync(async (req, res) => { 
//    let result = listingSchema.validate(req.body);
//    console.log(result);
//    if(result.error){
//     throw new ExpressError(400, result.error);
//    }
   const newListing = new Listing(req.body.listing);
   await newListing.save();
   res.redirect("/listings");          
}));


//EDIT ROUTE
app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
    let {id} = req.params; //extracting the id
    const listing = await Listing.findById(id);   //finding listing on the basis of id
        //jo bhi data(listing) aaega usee ham pass kar denge edit.ejs ko
        res.render("listings/edit.ejs", {listing});
}));


//UPDATE ROUTE
app.put(
    "/listings/:id", 
    validateListing,
    wrapAsync(async (req, res) => {
      let {id} = req.params; //extracting the id
      await Listing.findByIdAndUpdate(id, {...req.body.listing});
    //   res.redirect("/listings");

      //show route pe bhi redirect kar sakte hai
      res.redirect(`/listings/${id}`);
}));


//DELETE ROUTE
app.delete("/listings/:id", wrapAsync(async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
}));



//REVIEWs POST-ROUTE
app.post("/listings/:id/reviews", validateReview, wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    // console.log("New review saved");
    // res.send("New review added");

    res.redirect(`/listings/${listing._id}`);
}));


//REVIEWS DELETE ROUTE
app.delete("/listings/:id/reviews/:reviewId", wrapAsync(async (req, res) => {
    let {id, reviewId} = req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);

    res.redirect(`/listings/${id}`);
}));



// //TESTING THE MODEL
// app.get("/testListing", async (req, res) => {    //accessing the model
//     let sampleListing = new Listing({
//         title: "My New Villa",
//         description: "By the beach",
//         image:"",
//         price: 1200,                 //SAMPLE LISTING(creating a dummy data into MongoDB DataBase)
//         location: "Calangaute, Goa",
//         country: "India",
//     });
//     //SAVING THE SAMPLE LISTING INTO THE DATABASE
//     await sampleListing.save();
//     console.log("sample(dummy) data was saved");
//     res.send("successful testing");
// });


//SENDING STANDARD REESPONSE IF NON OF THE ROUTE GETS THE REQUEST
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