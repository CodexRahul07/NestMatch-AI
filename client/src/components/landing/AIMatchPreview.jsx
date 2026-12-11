import { motion } from "framer-motion";
import {
  Sparkles,
  Brain,
  MapPin,
  Wallet,
  CheckCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";


const matches = [
  {
    name: "Rahul Sharma",
    score: "94%",
    reason:
      "Similar lifestyle, budget and daily routine",
  },

  {
    name: "Priya Singh",
    score: "91%",
    reason:
      "Matching location and living preferences",
  },

  {
    name: "Aman Verma",
    score: "87%",
    reason:
      "Compatible habits and interests",
  },
];


const AIMatchPreview = () => {

  return (

    <section className="py-24 bg-gradient-to-b from-blue-50 to-white">


      <div className="max-w-7xl mx-auto px-6">


        <div className="grid md:grid-cols-2 gap-12 items-center">


          {/* Left Side */}

          <motion.div

            initial={{
              opacity:0,
              x:-50
            }}

            whileInView={{
              opacity:1,
              x:0
            }}

            viewport={{
              once:true
            }}

          >

            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full">

              <Sparkles size={18}/>

              AI Powered Matching

            </div>



            <h2 className="mt-6 text-4xl md:text-5xl font-bold">

              Find Roommates Who

              <span className="text-blue-600">
                Match Your Lifestyle
              </span>

            </h2>



            <p className="mt-6 text-gray-600 text-lg">

              Our AI analyzes your personality,
              budget, habits and preferences to
              find meaningful roommate matches.

            </p>



            <div className="mt-8 space-y-5">


              <div className="flex gap-4">

                <Brain className="text-blue-600"/>

                <div>

                  <h4 className="font-semibold">
                    AI Personality Analysis
                  </h4>

                  <p className="text-gray-500 text-sm">
                    Understand your living style.
                  </p>

                </div>

              </div>



              <div className="flex gap-4">

                <MapPin className="text-green-600"/>

                <div>

                  <h4 className="font-semibold">
                    Location Matching
                  </h4>

                  <p className="text-gray-500 text-sm">
                    Find people nearby.
                  </p>

                </div>

              </div>



              <div className="flex gap-4">

                <Wallet className="text-purple-600"/>

                <div>

                  <h4 className="font-semibold">
                    Budget Compatibility
                  </h4>

                  <p className="text-gray-500 text-sm">
                    Match affordable options.
                  </p>

                </div>

              </div>


            </div>


          </motion.div>



          {/* Right Card */}


          <motion.div

            initial={{
              opacity:0,
              scale:0.8
            }}

            whileInView={{
              opacity:1,
              scale:1
            }}

          >

            <Card className="rounded-3xl shadow-xl">


              <CardHeader>

                <CardTitle className="flex justify-between">

                  AI Match Results

                  <Sparkles className="text-purple-600"/>

                </CardTitle>

              </CardHeader>



              <CardContent className="space-y-5">


                {matches.map((match,index)=>(


                  <div
                    key={index}
                    className="p-5 rounded-xl bg-gray-50"
                  >

                    <div className="flex justify-between">


                      <h3 className="font-bold">
                        {match.name}
                      </h3>


                      <span className="text-green-600 font-bold">

                        {match.score}

                      </span>


                    </div>



                    <p className="text-sm text-gray-600 mt-2">

                      {match.reason}

                    </p>



                    <div className="flex gap-2 mt-3 text-blue-600 text-sm">

                      <CheckCircle size={16}/>

                      Highly Compatible

                    </div>


                  </div>


                ))}


              </CardContent>


            </Card>


          </motion.div>


        </div>


      </div>


    </section>

  );
};


export default AIMatchPreview;