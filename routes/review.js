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


//REVIEWs POST-ROUTE
router.post(
    "/",
    isLoggedIn, 
    validateReview, 
    wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;   //new review create kar rahe hai toh uske related ek author associated hone chanhiye
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    // console.log("New review saved");
    // res.send("New review added");

    req.flash("success", "New Review Added !");
    res.redirect(`/listings/${listing._id}`);
}));


//REVIEWS DELETE ROUTE
router.delete(
    "/:reviewId",
    isLoggedIn,
    isreviewAuthor,  //review delete karne se pehle check karo ki jo delete kar rha hai usne hi review create kiya hai 
    wrapAsync(async (req, res) => {
    let {id, reviewId} = req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review Deleted !");
    res.redirect(`/listings/${id}`);
}));


//exporting the router object 
module.exports = router;