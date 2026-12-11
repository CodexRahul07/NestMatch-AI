import { motion } from "framer-motion";
import {
  Brain,
  Home,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";


const features = [
  {
    icon: Brain,
    title: "AI Compatibility Matching",
    description:
      "Our AI analyzes lifestyle, habits, budget and personality preferences to find the most compatible roommates.",
  },

  {
    icon: Home,
    title: "Smart Room Discovery",
    description:
      "Discover verified rooms and flats based on location, rent range, amenities and your personal requirements.",
  },

  {
    icon: MapPin,
    title: "Location Based Matching",
    description:
      "Find roommates and properties around your preferred locations using intelligent geo-based search.",
  },

  {
    icon: MessageCircle,
    title: "Real-Time Communication",
    description:
      "Connect with potential roommates instantly through secure real-time chat.",
  },

  {
    icon: ShieldCheck,
    title: "Verified Profiles",
    description:
      "Build trust with verified user profiles and detailed lifestyle information.",
  },

  {
    icon: Sparkles,
    title: "AI Lifestyle Insights",
    description:
      "Get AI-generated compatibility explanations showing why someone is a good match.",
  },
];


const Features = () => {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">


        {/* Heading */}

        <motion.div
          initial={{
            opacity:0,
            y:40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.6
          }}

          viewport={{
            once:true
          }}

          className="text-center mb-16"
        >

          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-5">

            <Sparkles size={18}/>

            Powerful Features

          </div>


          <h2 className="text-4xl md:text-5xl font-bold">

            Everything You Need To
            <span className="text-blue-600">
              Find The Right Match
            </span>

          </h2>


          <p className="mt-5 text-gray-600 max-w-2xl mx-auto">

            NestMatch AI combines artificial intelligence,
            location intelligence and real-time communication
            to simplify roommate discovery.

          </p>


        </motion.div>



        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">


          {features.map((feature,index)=>{


            const Icon = feature.icon;


            return (

              <motion.div

                key={index}

                initial={{
                  opacity:0,
                  y:40
                }}

                whileInView={{
                  opacity:1,
                  y:0
                }}

                transition={{
                  delay:index*0.1
                }}

                viewport={{
                  once:true
                }}

              >


                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2">


                  <CardHeader>


                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">

                      <Icon
                        className="text-blue-600"
                        size={26}
                      />

                    </div>


                    <CardTitle>

                      {feature.title}

                    </CardTitle>


                  </CardHeader>



                  <CardContent>


                    <p className="text-gray-600 leading-relaxed">

                      {feature.description}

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


export default Features;