const express = require("express");

const router = express.Router();


// Controllers

const {
    getProfile,
    updateProfile,
    getDashboard

} = require("../controllers/userController");



// Middleware

const authMiddleware =
require("../middleware/authMiddleware");





// =================================
// USER PROFILE ROUTES
// =================================


// Get logged-in user profile

router.get(
    "/profile",
    authMiddleware,
    getProfile
);




// Update user profile

router.put(
    "/profile",
    authMiddleware,
    updateProfile
);





// =================================
// DASHBOARD ROUTE
// =================================


// Get dashboard information

router.get(
    "/dashboard",
    authMiddleware,
    getDashboard
);






module.exports = router;