//Requiring the Express
const express = require("express");


//Creating the Router Object 
const router = express.Router();


//Requiring the wrapAsync
const wrapAsync = require("../utils/wrapAsync.js");



//Requiring the Listing Model
const Listing = require("../models/listing.js");


//Requiring LOGGED-IN Middleware
const {isLoggedIn} = require("../middleware.js");


//Requiring OWNER Middleware
const {isOwner} = require("../middleware.js");


//Requiring OWNER Middleware
const {validateListing} = require("../middleware.js");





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
    const listing = await Listing.findById(id)     //finding on the basis of id
    .populate("reviews")  //listing jo database se aa rhi hai uske related sare reviews toh aaenge
    .populate("owner");   //sath mein owner ki bhi saari information aaegi

    if(!listing){
        req.flash("error", "The listing you requested for does not exist !");
        res.redirect("/listings");
    }

    console.log(listing);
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

   const newListing = new Listing(req.body.listing);
   //new listing ka jo qwner ho uske andar current user ki hi id store ho
   newListing.owner = req.user._id;
   //new listing is saving
   await newListing.save();
   req.flash("success", "New Listing Created !");
   res.redirect("/listings");          
}));


//EDIT ROUTE
router.get(
    "/:id/edit", 
    isLoggedIn,
    isOwner,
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
    isLoggedIn,  //kya user logged-in hai 
    isOwner,  //kya user ke pass permission hai update karne ki(kya user OWNER hai)
    validateListing,
    wrapAsync(async (req, res) => {
      let {id} = req.params; //extracting the id
      await Listing.findByIdAndUpdate(id, { ...req.body.listing });
      req.flash("success", "Listing Updated !");    
      //show route pe bhi redirect kar sakte hai
      res.redirect(`/listings/${id}`);
}));


//DELETE ROUTE
router.delete(
    "/:id",
    isLoggedIn,
    isOwner,
    wrapAsync(async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted !");
    res.redirect("/listings");
}));


//exporting the router object 
module.exports = router;