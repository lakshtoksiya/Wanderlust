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


//Requring Multipart/form-data(MULTER)
const multer = require("multer");
//Requiring storage of cloudinary
const {storage} = require("../cloudConfig.js");
//Initializing Multer(Requiring Upload)
const upload = multer ({ storage });   //multer by default hamari files ko cloudinary ki storage mein save karvaega

//router.route(path)
router
.route("/")
//INDEX ROUTE (TO PRINT ALL THE DATA)
.get(wrapAsync(listingController.index))   //jaise hi router ke pass get request aaye(root route ke pass)->waise hi kya ho index name ka jo callback function hai wo execute ho jaye

//CREATE ROUTE(accepting request from new route)
   //ASYNCHRONOUS FUNCTION because we are performing changes in the DataBase
     //Request sending from HOPPSTOCH or POSTMAN
.post( 
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
);


//NEW ROUTE
router.get("/new", isLoggedIn, listingController.renderNewForm);


router
.route("/:id")
//SHOW ROUTE(individual listing ka poora-ka-poora data print karvana)
.get(wrapAsync(listingController.showListing))
//UPDATE ROUTE
.put(
    isLoggedIn,  //kya user logged-in hai 
    isOwner,  //kya user ke pass permission hai update karne ki(kya user OWNER hai)
    upload.single("listing[image]"),  //middleware -> multer hamari images ko parse karega then vo cloudinary par save hogi 
    validateListing,
    wrapAsync(listingController.updateListing)
)
//DELETE ROUTE
.delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.deleteListing)
);


//EDIT ROUTE
router.get(
    "/:id/edit", 
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm)
);


//exporting the router object 
module.exports = router;