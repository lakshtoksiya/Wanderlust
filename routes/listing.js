//Requiring the Express
const express = require("express");


//Creating the Router Object 
const router = express.Router();


//Requiring the wrapAsync
const wrapAsync = require("../utils/wrapAsync.js");


//Requiring ExpressError CLASS
const ExpressError = require("../utils/ExpressError.js");


//Requiring JOI-SCHEMA Validation for Listing
const {listingSchema} = require("../schema.js");


//Requiring the Listing Model
const Listing = require("../models/listing.js");


//Requiring LOGGED-IN Middleware
const {isLoggedIn} = require("../middleware.js");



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


//INDEX ROUTE (TO PRINT ALL THE DATA)
router.get("/", wrapAsync(async (req, res) => {
       const allListings = await Listing.find({});
       res.render("listings/index.ejs", {allListings});
    }));


//NEW ROUTE
router.get("/new", isLoggedIn,(req, res) => {
    res.render("listings/new.ejs")
});


//SHOW ROUTE(individual listing ka poora-ka-poora data print karvana)
router.get("/:id" , wrapAsync(async (req, res) => {
    let {id} = req.params;//extracting the id
    const listing = await Listing.findById(id).populate("reviews");;   //finding on the basis of id

    if(!listing){
        req.flash("error", "The listing you requested for does not exist !");
        res.redirect("/listings");
    }

    //jo bhi data aaega usee ham pass kar denge show.ejs ko
    res.render("listings/show.ejs", {listing});

}));



//CREATE ROUTE(accepting request from new route)
   //ASYNCHRONOUS FUNCTION because we are performing changes in the DataBase
     //Request sending from HOPPSTOCH or POSTMAN
router.post(
    "/", 
    isLoggedIn,
    validateListing,
    wrapAsync(async (req, res) => { 
//    let result = listingSchema.validate(req.body);
//    console.log(result);
//    if(result.error){
//     throw new ExpressError(400, result.error);
//    }
   const newListing = new Listing(req.body.listing);
   await newListing.save();
   req.flash("success", "New Listing Created !");
   res.redirect("/listings");          
}));


//EDIT ROUTE
router.get(
    "/:id/edit", 
    isLoggedIn,
    wrapAsync(async (req, res) => {
    let {id} = req.params; //extracting the id
    const listing = await Listing.findById(id);   //finding listing on the basis of id

    //agar ye listing hamare liye exist nhi karti 
    if(!listing){
        req.flash("error", "The listing you requested for does not exist !");
        res.redirect("/listings");
    }

    //jo bhi data(listing) aaega usee ham pass kar denge edit.ejs ko
    res.render("listings/edit.ejs", {listing});

}));


//UPDATE ROUTE
router.put(
    "/:id",
    isLoggedIn, 
    validateListing,
    wrapAsync(async (req, res) => {
      let {id} = req.params; //extracting the id
      await Listing.findByIdAndUpdate(id, {...req.body.listing});
    //   res.redirect("/listings");

      req.flash("success", "Listing Updated !");    
      //show route pe bhi redirect kar sakte hai
      res.redirect(`/listings/${id}`);
}));


//DELETE ROUTE
router.delete(
    "/:id",
    isLoggedIn,
    wrapAsync(async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted !");
    res.redirect("/listings");
}));


//exporting the router object 
module.exports = router;