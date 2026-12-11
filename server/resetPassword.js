const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

const resetPassword = async () => {

    try {

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB Connected");


        const newPassword = "123456";


        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );


        await User.findOneAndUpdate(
            {
                email:"rahul@test.com"
            },
            {
                password: hashedPassword
            }
        );


        console.log("Password Updated Successfully");

        console.log("New Password: 123456");


        process.exit();


    }
    catch(error){

        console.log(error);

        process.exit(1);

    }

};


resetPassword();