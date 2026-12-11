import React, { useEffect, useState } from "react";

import {
    UserRound,
    MapPin,
    Briefcase,
    Sparkles,
    CheckCircle,
    Heart,
    Send,
    RefreshCcw
} from "lucide-react";


import API from "../services/api";





const FindRoommates = () => {


    const [matches,setMatches] = useState([]);

    const [loading,setLoading] = useState(true);

    const [error,setError] = useState("");





    useEffect(()=>{

        fetchMatches();

    },[]);







    const fetchMatches = async()=>{


        try{


            setLoading(true);


            const response =
            await API.get("/matches");



            setMatches(

                response.data.matches || []

            );


        }


        catch(error){


            console.log(
                "Match Error:",
                error
            );


            setError(
                "Unable to find AI roommate matches"
            );


        }


        finally{


            setLoading(false);


        }


    };









    const getBadgeStyle=(score)=>{


        if(score >= 80)

            return "bg-green-100 text-green-700";


        if(score >=60)

            return "bg-blue-100 text-blue-700";


        if(score >=40)

            return "bg-yellow-100 text-yellow-700";


        return "bg-red-100 text-red-700";


    };









    if(loading){


        return(

            <div className="min-h-screen flex flex-col justify-center items-center">


                <div className="animate-spin mb-5">

                    <Sparkles size={45}/>

                </div>


                <h1 className="text-2xl font-bold">

                    AI is finding your perfect roommate 🤖

                </h1>


                <p className="text-gray-500 mt-2">

                    Analyzing lifestyle, budget and preferences...

                </p>


            </div>

        );


    }








    if(error){


        return(

            <div className="min-h-screen flex flex-col justify-center items-center">


                <h1 className="text-xl text-red-500 mb-5">

                    {error}

                </h1>


                <button

                onClick={fetchMatches}

                className="bg-blue-600 text-white px-5 py-3 rounded-xl flex gap-2 items-center"

                >

                    <RefreshCcw size={18}/>

                    Try Again

                </button>


            </div>

        );


    }








    return(


        <div className="min-h-screen bg-gray-100 p-8">





            <div className="max-w-6xl mx-auto mb-10">


                <h1 className="text-4xl font-bold">

                    Find Your Perfect Roommate 🏠

                </h1>



                <p className="text-gray-600 mt-3">

                    AI-powered roommate recommendations based on your lifestyle.

                </p>




                <div className="mt-5 bg-white shadow rounded-xl p-5">


                    <h2 className="text-xl font-bold">

                        🤖 AI Matching System

                    </h2>


                    <p className="text-gray-600 mt-2">

                        Found {matches.length} compatible roommate matches.

                    </p>


                </div>


            </div>









            {
                matches.length === 0 ?


                (

                <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow text-center">


                    <h2 className="text-2xl font-bold">

                        No matches found 😔

                    </h2>


                    <p className="text-gray-600 mt-3">

                        Complete your profile preferences to get better AI recommendations.

                    </p>


                </div>


                )


                :



                (

                <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">





                {
                    matches.map((match)=>(



                    <div

                    key={match.user.id}

                    className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-xl transition"



                    >






                    {/* USER INFO */}



                    <div className="flex items-center gap-5">


                        {

                        match.user.profileImage ?

                        (

                        <img

                        src={match.user.profileImage}

                        className="w-20 h-20 rounded-full object-cover"

                        />

                        )


                        :

                        (

                        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">


                            <UserRound size={40}/>


                        </div>

                        )

                        }




                        <div>


                            <h2 className="text-2xl font-bold">

                                {match.user.name}

                            </h2>



                            <p className="flex gap-2 text-gray-600">

                                <MapPin size={17}/>

                                {match.user.city}

                            </p>



                            <p className="flex gap-2 text-gray-600">

                                <Briefcase size={17}/>

                                {match.user.occupation}

                            </p>



                        </div>


                    </div>









                    {/* SCORE */}


                    <div className="mt-7">


                        <div className="flex justify-between">


                            <b>
                                Compatibility
                            </b>


                            <b className="text-green-600">

                                {match.compatibility}%

                            </b>


                        </div>



                        <div className="bg-gray-200 h-4 rounded-full mt-3">


                            <div

                            className="bg-green-500 h-4 rounded-full"

                            style={{

                                width:`${match.compatibility}%`

                            }}

                            >


                            </div>


                        </div>


                    </div>










                    {/* LEVEL */}


                    <div className="mt-6">


                        <span

                        className={`px-4 py-2 rounded-full font-semibold ${getBadgeStyle(match.compatibility)}`}

                        >


                        {match.matchLevel || "Good Match 🟡"}


                        </span>


                    </div>









                    {/* REASONS */}



                    <div className="mt-7">


                        <h3 className="font-bold flex gap-2">


                            <Heart size={20}/>

                            Why this match?

                        </h3>



                        <ul className="mt-3 space-y-2">


                        {

                        match.reasons?.map(

                        (reason,index)=>(


                        <li

                        key={index}

                        className="flex gap-2 text-gray-700"

                        >

                            <CheckCircle

                            size={18}

                            className="text-green-500"

                            />


                            {reason}


                        </li>


                        )

                        )

                        }


                        </ul>


                    </div>









                    {/* GEMINI */}



                    {

                    match.aiExplanation &&


                    <div className="mt-7 bg-purple-50 p-5 rounded-xl">


                        <h3 className="font-bold text-purple-700 flex gap-2">


                            <Sparkles size={20}/>


                            Gemini AI Analysis


                        </h3>



                        <p className="mt-3 text-gray-700">


                            {match.aiExplanation}


                        </p>


                    </div>


                    }








                    <button


                    className="mt-7 w-full bg-black text-white py-3 rounded-xl flex justify-center items-center gap-2 hover:bg-gray-800"


                    >


                        <Send size={18}/>


                        Send Match Request


                    </button>






                    </div>


                    ))

                }





                </div>


                )

            }





        </div>


    );


};






export default FindRoommates;