const User = require("../models/User");




// =================================
// GET CURRENT USER PROFILE
// =================================

const getProfile = async(req,res)=>{


    try{


        const user =
        await User.findById(req.user.id)
        .select("-password");



        if(!user){


            return res.status(404).json({

                success:false,

                message:"User not found"

            });


        }





        res.status(200).json({

            success:true,

            user

        });



    }


    catch(error){


        console.log(
            "Get Profile Error:",
            error
        );



        res.status(500).json({

            success:false,

            message:error.message

        });



    }


};








// =================================
// UPDATE USER PROFILE
// =================================


const updateProfile = async(req,res)=>{


    try{


        const userId =
        req.user.id;




        const updatedUser =

        await User.findByIdAndUpdate(


            userId,


            {

                $set:req.body

            },


            {

                new:true,

                runValidators:true

            }


        )
        .select("-password");








        if(!updatedUser){


            return res.status(404).json({

                success:false,

                message:"User not found"

            });


        }






        res.status(200).json({


            success:true,


            message:

            "Profile updated successfully",



            user:

            updatedUser



        });






    }


    catch(error){



        console.log(

            "Update Profile Error:",

            error

        );



        res.status(500).json({


            success:false,


            message:error.message


        });



    }


};









// =================================
// GET DASHBOARD DATA
// =================================


const getDashboard = async(req,res)=>{


    try{


        const user =

        await User.findById(req.user.id)

        .select("-password");






        if(!user){


            return res.status(404).json({

                success:false,

                message:"User not found"

            });


        }








        // Profile completion


        let totalFields = 11;

        let completedFields = 0;




        const fields = [


            user.name,

            user.email,

            user.age,

            user.gender,

            user.city,

            user.occupation,

            user.bio,

            user.preferences?.budget,

            user.preferences?.food,

            user.preferences?.sleepSchedule,

            user.preferences?.cleanliness


        ];






        fields.forEach(field=>{


            if(field){

                completedFields++;

            }


        });








        const profileCompletion =

        Math.round(

            (completedFields / totalFields) * 100

        );









        res.status(200).json({



            success:true,



            dashboard:{



                user,



                profileCompletion,



                stats:{


                    profileStatus:

                    profileCompletion >=70

                    ?

                    "Completed"

                    :

                    "Incomplete",



                    aiMatches:0,



                    requests:0



                }



            }



        });






    }


    catch(error){


        console.log(

            "Dashboard Error:",

            error

        );



        res.status(500).json({


            success:false,


            message:error.message


        });


    }


};









module.exports = {


    getProfile,


    updateProfile,


    getDashboard


};