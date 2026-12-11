import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";


const Register = () => {


    const navigate = useNavigate();


    const [formData, setFormData] = useState({

        name: "",
        email: "",
        password: "",
        age: "",
        gender: "",
        occupation: "",
        city: ""

    });



    const [error, setError] = useState("");



    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };



    const handleSubmit = async (e) => {

        e.preventDefault();


        try {


            const response = await API.post(
                "/auth/register",
                formData
            );


            console.log(response.data);


            alert("Registration successful");


            navigate("/login");


        } catch (error) {


            setError(

                error.response?.data?.message ||
                "Registration failed"

            );


        }


    };



    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">


            <div className="bg-white p-8 rounded-xl shadow-md w-[450px]">


                <h1 className="text-3xl font-bold text-center mb-6">

                    Create NestMatch AI Account

                </h1>



                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >


                    <input
                        name="name"
                        placeholder="Full Name"
                        className="w-full border p-3 rounded"
                        onChange={handleChange}
                    />



                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        className="w-full border p-3 rounded"
                        onChange={handleChange}
                    />



                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        className="w-full border p-3 rounded"
                        onChange={handleChange}
                    />



                    <input
                        name="age"
                        placeholder="Age"
                        className="w-full border p-3 rounded"
                        onChange={handleChange}
                    />



                    <input
                        name="gender"
                        placeholder="Gender"
                        className="w-full border p-3 rounded"
                        onChange={handleChange}
                    />



                    <input
                        name="occupation"
                        placeholder="Occupation"
                        className="w-full border p-3 rounded"
                        onChange={handleChange}
                    />



                    <input
                        name="city"
                        placeholder="City"
                        className="w-full border p-3 rounded"
                        onChange={handleChange}
                    />



                    {
                        error && (

                            <p className="text-red-500">
                                {error}
                            </p>

                        )
                    }



                    <button
                        className="w-full bg-blue-600 text-white p-3 rounded"
                    >

                        Register

                    </button>


                </form>


            </div>


        </div>

    );

};


export default Register;