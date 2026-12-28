//Requiring Listing Model
const Listing = require("../models/listing");


//Requiring Review Model
const Review = require("../models/review");



//To create a review
module.exports.createReview = async (req, res) => {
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
};


//To delete reviews
module.exports.destroyReviews = async (req, res) => {
    let {id, reviewId} = req.params;

    await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review Deleted !");
    res.redirect(`/listings/${id}`);
};