//Requiring the Listing Models
const Listing = require("./models/listing");

//Requiring the Review Models
const Review = require("./models/review");


//Requiring ExpressError CLASS
const ExpressError = require("./utils/ExpressError.js");


//Requiring JOI-SCHEMA Validation for Listing
const {listingSchema} = require("./schema.js");


//Requiring JOI-SCHEMA Validation for Review
const {reviewSchema} = require("./schema.js");



//DEFINIG THE MIDDLEWARE'S
module.exports.isLoggedIn = (req, res, next) => {
     if (!req.isAuthenticated()) {
        //redirectUrl -> login route ko pass kar diya
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to create listing !");
        return res.redirect("/login");
    }
    next();
};


module.exports.saveRedirectUrl = (req, res, next) => {
    if(req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};


module.exports.isOwner = async(req, res, next) => {
    //Checking if the listing owner is the current-user
     let {id} = req.params;
     let listing = await Listing.findById(id);  //listing ko leke aaenge apne DATABASE se
      if(!listing.owner._id.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of this Listing");
        return res.redirect(`/listings/${id}`);
      }
      next();
};



//JOI_SCHEMA VALIDATION for LISTING
module.exports.validateListing = (req, res, next) => {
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
module.exports.validateReview = (req, res, next) => {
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


module.exports.isreviewAuthor = async(req, res, next) => {
    //Checking if the review author is the current-user
     let { id, reviewId } = req.params;
     let review = await Review.findById(reviewId);  //review ko leke aaenge apne DATABASE se

      if (!review) {
        req.flash("error", "Review does not exist!");
        return res.redirect(`/listings/${id}`);
      }

      if(!review.author || !review.author._id.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the author of this Review");
        return res.redirect(`/listings/${id}`);  //redirecting to the show page
      }
      next();
};