//Requiring the Express
const express = require("express");


//Creating the Router Object 
const router = express.Router({mergeParams: true});


//Requiring the wrapAsync
const wrapAsync = require("../utils/wrapAsync.js");


//Requiring ExpressError CLASS
const ExpressError = require("../utils/ExpressError.js");


//Requiring REVIEW-MODEL Schema
const Review = require("../models/review.js");

//Requiring the Listing Model Schema
const Listing = require("../models/listing.js")


//Requiring VALIDATE-REVIEW Middleware
const {
    validateReview, 
    isLoggedIn, 
    isreviewAuthor
} = require("../middleware.js");


//Requiring the REVIEW-CONTROLLER
const reviewController = require("../controllers/reviews.js");




//REVIEWs POST-ROUTE
router.post(
    "/",
    isLoggedIn, 
    validateReview, 
    wrapAsync(reviewController.createReview)
);


//REVIEWS DELETE ROUTE
router.delete(
    "/:reviewId",
    isLoggedIn,
    isreviewAuthor,  //review delete karne se pehle check karo ki jo delete kar rha hai usne hi review create kiya hai 
    wrapAsync(reviewController.destroyReviews)
);


//exporting the router object 
module.exports = router;