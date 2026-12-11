const express = require("express");

const router = express.Router();



const {

createProperty,

getProperties,

getProperty


}=require("../controllers/propertyController");



const authMiddleware =
require("../middleware/authMiddleware");





// Create Listing

router.post(

"/",

authMiddleware,

createProperty

);





// Get All Listings

router.get(

"/",

getProperties

);





// Single Property

router.get(

"/:id",

getProperty

);





module.exports = router;