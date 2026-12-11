// client/src/routes/AppRoutes.jsx


import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";



// Pages

import Home from "../pages/Home";

import Login from "../pages/Login";

import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";

import Profile from "../pages/Profile";

import FindRoommates from "../pages/FindRoommates";



// Future Pages (create later)

// import ListProperty from "../pages/ListProperty";

// import Chat from "../pages/Chat";




// Protected Route

import ProtectedRoute from "./ProtectedRoute";





function AppRoutes(){


    return(


        <BrowserRouter>


            <Routes>



                {/* =====================
                    Public Routes
                ====================== */}



                <Route

                    path="/"

                    element={<Home />}

                />





                <Route

                    path="/login"

                    element={<Login />}

                />





                <Route

                    path="/register"

                    element={<Register />}

                />









                {/* =====================
                    Protected Routes
                ====================== */}



                <Route

                    element={<ProtectedRoute />}

                >




                    {/* Dashboard */}


                    <Route

                        path="/dashboard"

                        element={<Dashboard />}

                    />






                    {/* Profile */}

                    <Route

                        path="/profile"

                        element={<Profile />}

                    />







                    {/* AI Matching */}

                    <Route

                        path="/find-roommates"

                        element={<FindRoommates />}

                    />








                    {/* Future */}

                    {/*

                    <Route

                        path="/list-property"

                        element={<ListProperty />}

                    />



                    <Route

                        path="/chat"

                        element={<Chat />}

                    />

                    */}





                </Route>









                {/* =====================
                    404 Page
                ====================== */}



                <Route

                    path="*"

                    element={

                        <div className="flex h-screen items-center justify-center">

                            <h1 className="text-4xl font-bold">

                                404 - Page Not Found

                            </h1>

                        </div>

                    }

                />






            </Routes>



        </BrowserRouter>


    );


}



export default AppRoutes;