import Navbar from "@/Components/Navbar";
import HeroSection from "@/Components/HeroSection";
import AboutSection from "@/Components/AboutSection";
import ServicesSection from "@/Components/ServicesSection";
import CustomerReviews from "@/Components/CustomerReviews";
import Footer from "@/Components/Footer";


function Home() {
  return (
    <>
    <Navbar/>
     <HeroSection />
     <AboutSection />
     <ServicesSection />
     <CustomerReviews />
   
    <Footer /> 

    </>
  );
}

export default Home;