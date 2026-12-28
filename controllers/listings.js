const { model } = require("mongoose");

//Requirng the Listings
const Listing = require("../models/listing");



//To render all the listings (INDEX ROUTE)
module.exports.index = async (req, res) => {
       const allListings = await Listing.find({});
       res.render("listings/index.ejs", {allListings});
    }

//To render nnew form (NEW ROUTE)   
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs")
} 

//To show the individual listings(SHOW ROUTE)
module.exports.showListing = async (req, res) => {
    let {id} = req.params;//extracting the id
    const listing = await Listing.findById(id)     //finding on the basis of id
    .populate({
        path: "reviews",  //listing jo database se aa rhi hai uske related sare reviews toh aaenge, ab har ek individual review ke liye path mein author aa jaye
        populate: {
            path: "author",
        },
    })  
    .populate("owner");   //sath mein owner ki bhi saari information aaegi

    if(!listing){
        req.flash("error", "The listing you requested for does not exist !");
        res.redirect("/listings");
    }

    console.log(listing);
    //jo bhi data aaega usee ham pass kar denge show.ejs ko
    res.render("listings/show.ejs", {listing});

}

//To create new listing -> accepting the post request from new route(CREATE ROUTE)
module.exports.createListing = async (req, res) => { 

   const newListing = new Listing(req.body.listing);
   //new listing ka jo owner ho uske andar current user ki hi id store ho
   newListing.owner = req.user._id;
   //new listing is saving
   await newListing.save();
   req.flash("success", "New Listing Created !");
   res.redirect("/listings");          
}

//To edit the listing(EDIT ROUTE)
module.exports.renderEditForm = async (req, res) => {
    let {id} = req.params; //extracting the id
    const listing = await Listing.findById(id);   //finding listing on the basis of id

    //agar ye listing hamare liye exist nhi karti 
    if(!listing){
        req.flash("error", "The listing you requested for does not exist !");
        res.redirect("/listings");
    }

    //jo bhi data(listing) aaega usee ham pass kar denge edit.ejs ko
    res.render("listings/edit.ejs", {listing});

}

//To update the listing(UPDATE ROUTE)
module.exports.updateListing = async (req, res) => {
      let {id} = req.params; //extracting the id
      await Listing.findByIdAndUpdate(id, { ...req.body.listing });
      req.flash("success", "Listing Updated !");    
      //show route pe bhi redirect kar sakte hai
      res.redirect(`/listings/${id}`);
}

//To delete the listing(DELETE ROUTE)
module.exports.deleteListing = async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted !");
    res.redirect("/listings");
}

