import Banner from "../components/HomePage/Banner";
import CTA from "../components/HomePage/CTA";
import Features from "../components/HomePage/Features";
import Footer from "../components/HomePage/Footer";
import HeroSection from "../components/HomePage/HeroSection";
import Testimonials from "../components/HomePage/Testimonials";

const Home = () => {
  return (
    <>
      <Banner />
      <HeroSection/>
      <Features/>
      <Testimonials/>
      <CTA/>
      <Footer/>
    </>
  );
};

export default Home;
