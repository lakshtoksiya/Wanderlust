//Requiring the Mongoose
const mongoose = require("mongoose");
//mongoose.schema ko ham Schema mein store kar lenge for CONVENIENCE
const Schema = mongoose.Schema;

//Requiring Review Model
const Review = require("./review.js");

//Creating the Listing Schema
const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    // image: {
    //     type: String,
    //     default:
    //          "https://unsplash.com/photos/hand-holding-house-keys-over-miniature-houses-t0CRdNl_mTg",
    //     set: (v) =>       //Default image if user doesn't submit it
    //         v === ""
    //           ? "https://unsplash.com/photos/hand-holding-house-keys-over-miniature-houses-t0CRdNl_mTg"
    //           : v,
    // },
    image: {
    filename: {
        type: String,
        default: "listingimage",
     },
    url: {
        type: String,
        default: "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?auto=format&fit=crop&w=800&q=60",
    },
    },
    price: Number,
    location: String,
    country: String,
    reviews: [
        {
            type:Schema.Types.ObjectId,    //add revive into the listingSchema
            ref: "Review"
        },
    ],
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }
});


//Creating a Model by using above Schema
 const Listing = mongoose.model("Listing", listingSchema);
 module.exports = Listing; 

