import { motion } from "framer-motion";
import { Sparkles, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Hero = () => {
  return (
    <section className="pt-32 min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}

        <motion.div
          initial={{ opacity:0, x:-50 }}
          animate={{ opacity:1, x:0 }}
          transition={{ duration:0.7 }}
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 mb-6">

            <Sparkles size={18}/>
            AI Powered Roommate Matching

          </div>


          <h1 className="text-5xl md:text-6xl font-bold leading-tight">

            Find Your
            <span className="text-blue-600">
              Perfect Roommate
            </span>

            Using AI

          </h1>


          <p className="mt-6 text-lg text-gray-600">

            NestMatch AI helps you discover compatible
            roommates based on lifestyle, budget,
            location and preferences.

          </p>


          <div className="flex gap-4 mt-8">

            <Button size="lg">
              Find My Match
            </Button>

            <Button 
              variant="outline"
              size="lg"
            >
              Explore Rooms
            </Button>

          </div>


        </motion.div>



        {/* AI Match Card */}

        <motion.div
          initial={{opacity:0, scale:0.8}}
          animate={{opacity:1, scale:1}}
          transition={{duration:0.8}}
        >

          <Card className="p-8 shadow-xl rounded-3xl">

            <h3 className="text-xl font-bold mb-6">
              AI Compatibility Score
            </h3>


            <div className="space-y-5">


              <div className="flex justify-between">
                <span>Rahul Sharma</span>
                <b className="text-green-600">
                  94%
                </b>
              </div>


              <div className="flex justify-between">
                <span>Priya Singh</span>
                <b className="text-green-600">
                  91%
                </b>
              </div>


              <div className="flex justify-between">
                <span>Aman Verma</span>
                <b className="text-green-600">
                  87%
                </b>
              </div>


            </div>


            <div className="mt-8 flex gap-4 text-sm text-gray-500">

              <span className="flex gap-2">
                <MapPin size={16}/>
                Nearby
              </span>


              <span className="flex gap-2">
                <Users size={16}/>
                Verified
              </span>


            </div>


          </Card>

        </motion.div>


      </div>

    </section>
  );
};


export default Hero;