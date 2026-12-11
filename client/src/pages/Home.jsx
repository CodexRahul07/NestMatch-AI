import Navbar from "@/components/common/Navbar";

import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import AIMatchPreview from "@/components/landing/AIMatchPreview";
import Testimonials from "@/components/landing/Testimonials";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/common/Footer";


const Home = () => {
  return (
    <>

      <Navbar />

      <Hero />

      <Features />

      <HowItWorks />

      <AIMatchPreview />

      <Testimonials />

      <CTA />

      <Footer />

    </>
  );
};


export default Home;