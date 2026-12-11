// client/src/pages/Profile.jsx


import React, { useEffect, useState } from "react";

import API from "../services/api";

import {
    UserRound,
    MapPin,
    Briefcase,
    Save
} from "lucide-react";



const Profile = () => {


    const [user,setUser] = useState(null);

    const [loading,setLoading] = useState(true);


    const [message,setMessage] = useState("");





    // =========================
    // Fetch Profile
    // =========================


    useEffect(()=>{

        getProfile();

    },[]);






    const getProfile = async()=>{


        try{


            const response =
            await API.get("/users/profile");



            setUser(
                response.data.user
            );



        }


        catch(error){


            console.log(
                "Profile Fetch Error",
                error
            );


        }


        finally{


            setLoading(false);


        }


    };









    // =========================
    // Handle Input Change
    // =========================


    const handleChange = (e)=>{


        setUser({

            ...user,

            [e.target.name]:
            e.target.value

        });


    };









    const handlePreferenceChange = (e)=>{


        setUser({


            ...user,


            preferences:{


                ...user.preferences,


                [e.target.name]:
                e.target.value


            }


        });


    };









    // =========================
    // Update Profile
    // =========================


    const updateProfile = async()=>{


        try{


            const response =
            await API.put(

                "/users/profile",

                user

            );



            setMessage(
                "Profile Updated Successfully ✅"
            );



            setUser(
                response.data.user
            );



        }


        catch(error){


            console.log(
                "Update Error",
                error
            );


            setMessage(
                "Update Failed ❌"
            );


        }



    };










    if(loading){


        return(

            <div className="h-screen flex justify-center items-center">

                Loading Profile...

            </div>

        );


    }









    return(


<div className="min-h-screen bg-gray-100 p-8">





<h1 className="text-4xl font-bold text-center mb-8">

    My Profile 👤

</h1>









<div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">





<div className="flex items-center gap-5 mb-8">


<div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">

<UserRound size={40}/>

</div>



<div>


<h2 className="text-2xl font-bold">

{user.name}

</h2>


<p className="text-gray-600">

{user.email}

</p>


</div>


</div>









{/* Personal Details */}


<h3 className="text-xl font-bold mb-4">

Personal Details

</h3>





<input

className="border p-3 w-full rounded mb-4"

name="name"

value={user.name || ""}

onChange={handleChange}

/>





<input

className="border p-3 w-full rounded mb-4"

name="city"

value={user.city || ""}

onChange={handleChange}

/>







<input

className="border p-3 w-full rounded mb-4"

name="occupation"

value={user.occupation || ""}

onChange={handleChange}

/>









<textarea

className="border p-3 w-full rounded mb-6"

name="bio"

value={user.bio || ""}

onChange={handleChange}

placeholder="Write something about yourself"

/>









<h3 className="text-xl font-bold mb-4">

Roommate Preferences 🏠

</h3>









<input

className="border p-3 w-full rounded mb-4"

name="budget"

value={
user.preferences?.budget || ""
}

onChange={handlePreferenceChange}

placeholder="Monthly Budget"

/>









<input

className="border p-3 w-full rounded mb-4"

name="food"

value={
user.preferences?.food || ""
}

onChange={handlePreferenceChange}

placeholder="Food Preference"

/>








<input

className="border p-3 w-full rounded mb-4"

name="sleepSchedule"

value={
user.preferences?.sleepSchedule || ""
}

onChange={handlePreferenceChange}

placeholder="Sleep Schedule"

/>








<input

className="border p-3 w-full rounded mb-4"

name="cleanliness"

value={
user.preferences?.cleanliness || ""
}

onChange={handlePreferenceChange}

placeholder="Cleanliness"

/>









<button


onClick={updateProfile}


className="bg-blue-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-700"


>


<Save size={20}/>


Save Changes


</button>








{

message &&

<p className="mt-5 text-green-600 font-semibold">

{message}

</p>

}





</div>




</div>


    );


};


export default Profile;