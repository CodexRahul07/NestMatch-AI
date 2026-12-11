// server/controllers/matchController.js


const User = require("../models/User");

const calculateMatch =
require("../services/matchingService");


const generateMatchExplanation =
require("../services/geminiService");





const findMatches = async (req, res) => {


    try {


        // =====================================
        // Get Logged In User
        // =====================================


        const currentUser =
        await User.findById(req.user.id)
        .lean();



        if(!currentUser){


            return res.status(404).json({

                success:false,

                message:"User not found"

            });


        }





        // DEBUG CURRENT USER

        console.log("\n==============================");

        console.log(
            "USER ID:",
            req.user.id
        );


        console.log(
            "CURRENT USER:",
            currentUser.name
        );


        console.log(
            "CURRENT USER PREFERENCES:",
            currentUser.preferences
        );


        console.log("==============================\n");









        // =====================================
        // Find Other Users
        // =====================================


        const users =
        await User.find({

            _id:{
                $ne:req.user.id
            }

        })
        .lean();







        const matches = [];








        // =====================================
        // Calculate Compatibility
        // =====================================


        for(const user of users){



            console.log(
                "\nCandidate:",
                user.name
            );


            console.log(
                "Candidate Preferences:",
                user.preferences
            );





            const result =
            calculateMatch(

                currentUser,

                user

            );







            // =====================================
            // Match Level
            // =====================================


            let matchLevel;



            if(result.score >= 85){


                matchLevel =
                "Excellent Match 🔥";


            }

            else if(result.score >= 60){


                matchLevel =
                "Great Match 🟢";


            }

            else if(result.score >= 40){


                matchLevel =
                "Good Match 🟡";


            }

            else{


                matchLevel =
                "Low Match 🔴";


            }









            // =====================================
            // Gemini AI Explanation
            // =====================================


            let aiExplanation =
            "";



            try{


                aiExplanation =
                await generateMatchExplanation(

                    currentUser,

                    user,

                    result.score,

                    result.reasons

                );


            }


            catch(error){


                console.log(
                    "Gemini Error:",
                    error.message
                );


                aiExplanation =
                "This match is calculated using lifestyle compatibility.";

            }









            // =====================================
            // Push Match Result
            // =====================================


            matches.push({



                user:{


                    id:user._id,


                    name:user.name,


                    city:user.city,


                    occupation:user.occupation,


                    profileImage:
                    user.profileImage || ""


                },



                compatibility:
                result.score,



                matchLevel,



                reasons:
                result.reasons,



                aiExplanation


            });




        }









        // =====================================
        // Sort Matches
        // =====================================


        matches.sort(

            (a,b)=>

            b.compatibility -
            a.compatibility

        );









        return res.status(200).json({


            success:true,


            count:
            matches.length,


            matches



        });







    }



    catch(error){



        console.log(
            "Match Controller Error:",
            error
        );



        return res.status(500).json({


            success:false,


            message:error.message


        });


    }



};







module.exports = {

    findMatches

};