//Requiring the Mongoose
const mongoose = require("mongoose");
//mongoose.schema ko ham Schema mein store kar lenge for CONVENIENCE
const Schema = mongoose.Schema;


//CREATING REVIEW SCHEMA
const reviewSchema = new Schema({
    comment: String,
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    createdAt: {
        type: Date,
        default: Date.now()
    },
});

//exporting these schema
module.exports = mongoose.model("Review", reviewSchema);