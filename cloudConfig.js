//Requiring both -> Cloudinary and Multer-Storage-Cloudinary
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary-v2");


//Configure -> kisi chiz ko jodna(Backend ko Cloundinary ke account se jodna)
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
})


//Defining the Storage
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'wanderlust_DEV',
        allowedFormats: ["png", "jpg", "jpeg"],  //supports promise as well
    },
});


module.exports = {
    cloudinary,
    storage,
};