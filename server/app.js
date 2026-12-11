// server/app.js


const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");



const app = express();







// =====================================
// GLOBAL MIDDLEWARE
// =====================================



// React Frontend Connection

app.use(

    cors({

        origin:[

            "http://localhost:5173",

            "http://localhost:5174",

            "https://nestmatch-ai.vercel.app"

        ],

        credentials:true

    })

);







// JSON Body Parser

app.use(

    express.json()

);







// Form Data Parser

app.use(

    express.urlencoded({

        extended:true

    })

);







// Cookie Parser

app.use(

    cookieParser()

);











// =====================================
// ROUTES
// =====================================







// =============================
// AUTH ROUTES
// =============================


const authRoutes =
require("./routes/authRoutes");


app.use(

    "/api/auth",

    authRoutes

);









// =============================
// USER ROUTES
// =============================


const userRoutes =
require("./routes/userRoutes");


app.use(

    "/api/users",

    userRoutes

);









// =============================
// AI MATCHING ROUTES
// =============================


const matchRoutes =
require("./routes/matchRoutes");


app.use(

    "/api/matches",

    matchRoutes

);









// =============================
// PROPERTY ROUTES
// =============================


const propertyRoutes =
require("./routes/propertyRoutes");


app.use(

    "/api/properties",

    propertyRoutes

);











// =====================================
// HEALTH CHECK ROUTE
// =====================================


app.get(

    "/",

    (req,res)=>{


        res.status(200).json({

            success:true,

            message:
            "NestMatch AI Backend Running 🚀"

        });


    }

);












// =====================================
// 404 ROUTE HANDLER
// =====================================


app.use(

    (req,res)=>{


        res.status(404).json({

            success:false,

            message:
            "API Route Not Found"

        });


    }

);











// =====================================
// GLOBAL ERROR HANDLER
// =====================================


app.use(

    (error,req,res,next)=>{


        console.log(

            "Server Error:",
            error

        );



        res.status(500).json({

            success:false,

            message:
            error.message ||
            "Internal Server Error"

        });


    }

);









module.exports = app;