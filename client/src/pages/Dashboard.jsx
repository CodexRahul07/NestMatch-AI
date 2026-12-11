import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";
import { AuthContext } from "../context/AuthContext";


const Dashboard = () => {


    const { user } = useContext(AuthContext);


    const [dashboard,setDashboard] = useState(null);

    const [loading,setLoading] = useState(true);

    const [error,setError] = useState("");





    useEffect(()=>{


        fetchDashboard();


    },[]);








    const fetchDashboard = async()=>{


        try{


            const response = await API.get(
                "/users/dashboard"
            );



            setDashboard(
                response.data.dashboard
            );


        }


        catch(error){


            console.log(
                "Dashboard Error:",
                error
            );


            setError(
                "Unable to load dashboard"
            );


        }


        finally{


            setLoading(false);


        }


    };







    if(loading){


        return(

            <div className="min-h-screen flex items-center justify-center">


                <h1 className="text-2xl font-bold">

                    Loading Dashboard 🚀

                </h1>


            </div>

        );


    }






    if(error){


        return(

            <div className="min-h-screen flex items-center justify-center">


                <h1 className="text-xl text-red-500">

                    {error}

                </h1>


            </div>

        );


    }







    return (

<div className="min-h-screen bg-gray-100 p-8">





{/* Header */}


<h1 className="text-4xl font-bold">

Welcome {user?.name || "User"} 👋

</h1>



<p className="text-gray-600 mt-2">

Your AI roommate journey dashboard

</p>








{/* Statistics */}



<div className="grid md:grid-cols-3 gap-6 mt-10">





<div className="bg-white rounded-2xl shadow p-6">


<h2 className="text-xl font-semibold">

Profile Completion

</h2>



<p className="text-4xl font-bold text-blue-600 mt-3">

{dashboard?.profileCompletion || 0}%

</p>



<div className="bg-gray-200 h-3 rounded-full mt-4">


<div

className="bg-blue-600 h-3 rounded-full"

style={{

width:
`${dashboard?.profileCompletion || 0}%`

}}

>


</div>


</div>



</div>









<div className="bg-white rounded-2xl shadow p-6">


<h2 className="text-xl font-semibold">

AI Matches 🤖

</h2>


<p className="text-4xl font-bold text-green-600 mt-3">

{dashboard?.stats?.aiMatches || 0}

</p>



<p className="text-gray-500">

Compatible roommates

</p>



</div>









<div className="bg-white rounded-2xl shadow p-6">


<h2 className="text-xl font-semibold">

Profile Status

</h2>



<p className="text-2xl font-bold text-green-600 mt-4">

{dashboard?.stats?.profileStatus}

</p>



</div>





</div>









{/* User Profile */}



<div className="bg-white rounded-2xl shadow p-8 mt-10 max-w-3xl">



<h2 className="text-2xl font-bold">

Your Profile

</h2>




<div className="mt-5 space-y-3">


<p>

<b>Name:</b> {dashboard?.user?.name}

</p>



<p>

<b>Email:</b> {dashboard?.user?.email}

</p>



<p>

<b>City:</b> {dashboard?.user?.city || "Not Added"}

</p>



<p>

<b>Occupation:</b> {dashboard?.user?.occupation || "Not Added"}

</p>



</div>





<Link to="/profile">


<button

className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"

>


Update Profile


</button>


</Link>



</div>









{/* AI Recommendation */}



<div className="bg-purple-50 rounded-2xl p-8 mt-10 max-w-3xl">


<h2 className="text-2xl font-bold">

🤖 AI Roommate Recommendation

</h2>



<p className="mt-3 text-gray-700">

Complete your profile and discover compatible roommates using our AI matching system.

</p>




<Link to="/find-roommates">


<button

className="mt-5 bg-black text-white px-6 py-3 rounded-xl"

>

Find Roommates

</button>


</Link>


</div>





</div>


    );

};


export default Dashboard;