// client/src/services/api.js


import axios from "axios";




// =============================
// Create Axios Instance
// =============================


const API = axios.create({


    baseURL:

    "http://localhost:5000/api",



    headers:{


        "Content-Type":
        "application/json"


    },


    withCredentials:true


});









// =============================
// Request Interceptor
// Automatically Attach JWT Token
// =============================


API.interceptors.request.use(


    (config)=>{


        const token =
        localStorage.getItem("token");



        if(token){


            config.headers.Authorization =
            `Bearer ${token}`;


        }



        return config;



    },


    (error)=>{


        return Promise.reject(error);


    }


);









// =============================
// Response Interceptor
// Handle Authentication Errors
// =============================


API.interceptors.response.use(


    (response)=>{


        return response;


    },



    (error)=>{


        if(error.response){



            // Token expired / invalid


            if(
                error.response.status === 401
            ){



                console.log(
                    "Session expired. Please login again."
                );



                localStorage.removeItem(
                    "token"
                );



                localStorage.removeItem(
                    "user"
                );



                window.location.href =
                "/login";


            }


        }



        return Promise.reject(error);



    }


);







export default API;