//Requiring the Mongoose
const mongoose = require("mongoose");
//mongoose.schema ko ham Schema mein store kar lenge for CONVENIENCE
const Schema = mongoose.Schema;


// Requiring PASSPORT-LOCAL-MONGOOSE
const passportLocalMongoose =
    require("passport-local-mongoose").default;

// console.log("Plugin Type:", typeof passportLocalMongoose);


//Defining the USER-SCHEMA
const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    }
});


//Adding Passport Plugin
//User ke andar plugin ke tarah pass kar denge PASSPORT_LOCAL_MONGOOSE ko
userSchema.plugin(passportLocalMongoose);


//exporting the userSchema to create user model
module.exports = mongoose.model("User", userSchema);