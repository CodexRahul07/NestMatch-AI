const mongoose = require("mongoose");



const propertySchema = new mongoose.Schema(


{

    owner:{


        type:mongoose.Schema.Types.ObjectId,

        ref:"User",

        required:true

    },



    title:{


        type:String,

        required:true

    },



    description:{


        type:String,

        required:true

    },



    location:{


        type:String,

        required:true

    },



    city:{


        type:String,

        required:true

    },



    rent:{


        type:Number,

        required:true

    },



    roomType:{


        type:String,

        enum:[

            "Single Room",

            "Shared Room",

            "Apartment",

            "Flat"

        ],


        default:"Shared Room"


    },



    genderPreference:{


        type:String,

        default:"Any"

    },



    amenities:[String],



    images:[String]



},


{

    timestamps:true

}


);



module.exports = mongoose.model(

    "Property",

    propertySchema

);