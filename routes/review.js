//Requiring the Express
const express = require("express");


//Creating the Router Object 
const router = express.Router({mergeParams: true});


//Requiring the wrapAsync
const wrapAsync = require("../utils/wrapAsync.js");


//Requiring ExpressError CLASS
const ExpressError = require("../utils/ExpressError.js");


//Requiring JOI-SCHEMA Validation for Review
const {reviewSchema} = require("../schema.js");


//Requiring REVIEW-MODEL Schema
const Review = require("../models/review.js");

//Requiring the Listing Model Schema
const Listing = require("../models/listing.js")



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


//REVIEWs POST-ROUTE
router.post("/", validateReview, wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    // console.log("New review saved");
    // res.send("New review added");

    req.flash("success", "New Review Added !");
    res.redirect(`/listings/${listing._id}`);
}));


//REVIEWS DELETE ROUTE
router.delete("/:reviewId", wrapAsync(async (req, res) => {
    let {id, reviewId} = req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review Deleted !");
    res.redirect(`/listings/${id}`);
}));


//exporting the router object 
module.exports = router;