const mongoose = require("mongoose");


const matchSchema = new mongoose.Schema(

{

    user1: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User"

    },


    user2: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "User"

    },


    compatibilityScore: {

        type: Number,

        default: 0

    },


    reasons: [

        String

    ]


},

{
    timestamps:true
}

);



module.exports = mongoose.model(
    "Match",
    matchSchema
);