const Property = require("../models/Property");




// =====================================
// CREATE PROPERTY
// =====================================


const createProperty = async(req,res)=>{


    try{


        const property = await Property.create({


            owner:req.user.id,


            ...req.body


        });





        res.status(201).json({

            success:true,

            message:"Property listed successfully",

            property

        });



    }


    catch(error){


        console.log(
            "Create Property Error:",
            error
        );


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


};









// =====================================
// GET ALL PROPERTIES
// =====================================


const getProperties = async(req,res)=>{


    try{


        const properties = await Property.find()

        .populate(

            "owner",

            "name email city occupation"

        )

        .sort({

            createdAt:-1

        });





        res.json({


            success:true,


            properties


        });



    }


    catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


};









// =====================================
// GET SINGLE PROPERTY
// =====================================


const getProperty = async(req,res)=>{


    try{


        const property = await Property.findById(

            req.params.id

        )
        .populate(

            "owner",

            "name email"

        );





        if(!property){


            return res.status(404).json({

                message:"Property not found"

            });


        }




        res.json({

            success:true,

            property

        });



    }


    catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


};








module.exports={


    createProperty,

    getProperties,

    getProperty


};