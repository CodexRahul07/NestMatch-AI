import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

import { Button } from "../ui/button";


const Navbar = () => {

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 border-b"
    >

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">


        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-xl">

          <Home className="text-blue-600" />

          <span>
            NestMatch AI
          </span>

        </div>



        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium">

          <a href="#">
            Home
          </a>

          <a href="#">
            Find Roommate
          </a>

          <a href="#">
            List Property
          </a>

          <a href="#">
            How It Works
          </a>

        </div>




        {/* Buttons */}
        <div className="flex gap-3">


          <Link to="/login">

            <Button variant="ghost">
              Login
            </Button>

          </Link>



          <Link to="/register">

            <Button>
              Get Started
            </Button>

          </Link>


        </div>



      </div>

    </motion.nav>
  );
};


export default Navbar;