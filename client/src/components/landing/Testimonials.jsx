import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";


const testimonials = [
  {
    name: "Ananya Sharma",
    role: "Software Engineer",
    text:
      "NestMatch AI helped me find a roommate who matched my lifestyle and budget."
  },

  {
    name: "Rahul Verma",
    role: "University Student",
    text:
      "The AI compatibility score made finding a flatmate much easier."
  },

  {
    name: "Priya Singh",
    role: "Working Professional",
    text:
      "I found a verified roommate near my workplace within days."
  }
];


const Testimonials = () => {

  return (

    <section className="py-24 bg-blue-50">


      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold">

            Loved By Users

          </h2>

          <p className="text-gray-600 mt-4">

            Real experiences from our community

          </p>

        </div>



        <div className="grid md:grid-cols-3 gap-8">


          {
            testimonials.map((item,index)=>(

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
                  delay:index*0.15
                }}

              >


                <Card className="h-full">


                  <CardContent className="p-8">


                    <div className="flex mb-4">

                      {
                        [1,2,3,4,5].map(star=>(

                          <Star
                            key={star}
                            size={18}
                            className="fill-yellow-400 text-yellow-400"
                          />

                        ))
                      }

                    </div>


                    <p className="text-gray-600">

                      "{item.text}"

                    </p>



                    <div className="mt-6">

                      <h4 className="font-bold">

                        {item.name}

                      </h4>


                      <p className="text-sm text-gray-500">

                        {item.role}

                      </p>


                    </div>


                  </CardContent>


                </Card>


              </motion.div>


            ))
          }


        </div>


      </div>


    </section>

  );

};


export default Testimonials;