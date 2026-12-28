//Requiring the Mongoose
const mongoose = require("mongoose");
//requiring the data from the data.js
const initData = require("./data.js");

//Requiring the Model
const Listing = require("../models/listing.js");

//FORMING CONNECTION WITH THE DATABASE
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then((res) => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({ ...obj, owner: "6b2d06f8a9ed2c6f38f2a9b8"}));
    await Listing.insertMany(initData.data);
    console.log("Data was intialized");
}

initDB();