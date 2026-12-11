import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import API from "../services/api";


const Login =()=>{


    const navigate = useNavigate();


    const [email,setEmail] = useState("");

    const [password,setPassword] = useState("");

    const [error,setError] = useState("");





    const handleLogin = async(e)=>{


        e.preventDefault();


        try{


            const response =
            await API.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );



            console.log(
                response.data
            );



            // Save JWT Token

            localStorage.setItem(
                "token",
                response.data.token
            );



            // Save User

            localStorage.setItem(
                "user",
                JSON.stringify(
                    response.data.user
                )
            );



            alert(
                "Login Successful"
            );



            navigate(
                "/dashboard"
            );



        }

        catch(error){


            console.log(
                error.response
            );


            setError(

                error.response?.data?.message ||
                "Login failed"

            );


        }


    };








return(

<div className="min-h-screen flex justify-center items-center bg-gray-100">


<form

onSubmit={handleLogin}

className="bg-white p-8 rounded-xl shadow-lg w-96"

>


<h1 className="text-3xl font-bold mb-6 text-center">

Login

</h1>



{
error &&

<p className="text-red-500 mb-3">

{error}

</p>

}





<input

type="email"

placeholder="Email"

className="border p-3 w-full mb-4 rounded"

value={email}

onChange={
(e)=>setEmail(e.target.value)
}

/>






<input

type="password"

placeholder="Password"

className="border p-3 w-full mb-4 rounded"

value={password}

onChange={
(e)=>setPassword(e.target.value)
}

/>





<button

className="bg-blue-600 text-white w-full py-3 rounded"

>

Login

</button>




</form>


</div>


);


};



export default Login;