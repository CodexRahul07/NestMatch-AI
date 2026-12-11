import { motion } from "framer-motion";
import {
  UserRound,
  BrainCircuit,
  Sparkles,
  Home,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";


const steps = [
  {
    number: "01",
    icon: UserRound,
    title: "Create Your Profile",
    description:
      "Add your lifestyle, budget, location and roommate preferences.",
  },

  {
    number: "02",
    icon: BrainCircuit,
    title: "AI Understands You",
    description:
      "Our AI analyzes your habits and living preferences.",
  },

  {
    number: "03",
    icon: Sparkles,
    title: "Get Smart Matches",
    description:
      "Receive compatibility scores with suitable roommates.",
  },

  {
    number: "04",
    icon: Home,
    title: "Connect & Move In",
    description:
      "Chat with matches and find your perfect living partner.",
  },
];


const HowItWorks = () => {
  return (
    <section className="py-24 bg-blue-50">

      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold">

            How NestMatch AI Works

          </h2>


          <p className="mt-4 text-gray-600">

            Simple steps to find your ideal roommate.

          </p>

        </div>



        <div className="grid md:grid-cols-4 gap-6">


          {steps.map((step,index)=>{

            const Icon = step.icon;


            return (

              <motion.div

                key={index}

                initial={{
                  opacity:0,
                  y:30
                }}

                whileInView={{
                  opacity:1,
                  y:0
                }}

                transition={{
                  delay:index * 0.1
                }}

              >

                <Card className="h-full">

                  <CardContent className="p-6 text-center">


                    <div className="text-4xl font-bold text-blue-200">

                      {step.number}

                    </div>



                    <div className="mx-auto my-5 w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center">

                      <Icon
                        className="text-white"
                        size={26}
                      />

                    </div>



                    <h3 className="font-bold text-lg">

                      {step.title}

                    </h3>


                    <p className="mt-3 text-sm text-gray-600">

                      {step.description}

                    </p>


                  </CardContent>

                </Card>


              </motion.div>

            );


          })}


        </div>


      </div>

    </section>
  );
};


export default HowItWorks;