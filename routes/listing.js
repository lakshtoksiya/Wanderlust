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


//Requiring VALIDATE-LISTING Middleware
const {validateListing} = require("../middleware.js");


//Requiring the Listing-Controller
const listingController = require("../controllers/listings.js");



//INDEX ROUTE (TO PRINT ALL THE DATA)
router.get("/", wrapAsync(listingController.index));    //jaise hi router ke pass get request aaye(root route ke pass)->waise hi kya ho index name ka jo callback function hai wo execute ho jaye


//NEW ROUTE
router.get("/new", isLoggedIn, listingController.renderNewForm);


//SHOW ROUTE(individual listing ka poora-ka-poora data print karvana)
router.get(
    "/:id" , 
    wrapAsync(listingController.showListing)
);



//CREATE ROUTE(accepting request from new route)
   //ASYNCHRONOUS FUNCTION because we are performing changes in the DataBase
     //Request sending from HOPPSTOCH or POSTMAN
router.post(
    "/", 
    isLoggedIn,
    validateListing,
    wrapAsync(listingController.createListing)
);


//EDIT ROUTE
router.get(
    "/:id/edit", 
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm)
);


//UPDATE ROUTE
router.put(
    "/:id",
    isLoggedIn,  //kya user logged-in hai 
    isOwner,  //kya user ke pass permission hai update karne ki(kya user OWNER hai)
    validateListing,
    wrapAsync(listingController.updateListing)
);


//DELETE ROUTE
router.delete(
    "/:id",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.deleteListing)
);


//exporting the router object 
module.exports = router;