const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white py-12">

      <div className="max-w-7xl mx-auto px-6">


        <div className="grid md:grid-cols-3 gap-10">


          <div>

            <h2 className="text-3xl font-bold">
              NestMatch AI
            </h2>

            <p className="mt-4 text-gray-400">

              AI-powered roommate discovery platform
              helping people find compatible living
              partners.

            </p>

          </div>



          <div>

            <h3 className="font-semibold text-lg mb-4">
              Platform
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                AI Matching
              </li>

              <li>
                Room Discovery
              </li>

              <li>
                Smart Recommendations
              </li>

            </ul>

          </div>




          <div>

            <h3 className="font-semibold text-lg mb-4">
              Contact
            </h3>

            <p className="text-gray-400">
              Built with MERN + AI
            </p>


            <p className="text-gray-400 mt-2">
              Final Year Project
            </p>


          </div>


        </div>



        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">


          © 2026 NestMatch AI. All rights reserved.


        </div>


      </div>

    </footer>
  );
};


export default Footer;