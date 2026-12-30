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
    image: {
    filename: {
        type: String,
        default: "listingimage"
    },
    url: {
        type: String,
        default: "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?auto=format&fit=crop&w=800&q=60",
        set: (v) => {
            if (typeof v === "string" && v.trim() === "") {
                return undefined;
            }
            return v;
        }
    }
},
    image: {
        url: String,
        filename: String,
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
    owner: {
         type:Schema.Types.ObjectId,
         ref: "User",
    },
    geometry: {
      type: {
        type: String,  // Dom't do `{loacation: { type: String }}`
        enum: ['Point'],  // 'location.type' must be 'Point'
        required: true
      }  ,
      coordinates: {
        type: [Number],
        required: true
      }
    },
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }
});


//Creating a Model by using above Schema
 const Listing = mongoose.model("Listing", listingSchema);
 module.exports = Listing; 

